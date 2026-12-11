import { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import gsap from 'gsap'
import { LEGEND_ITEMS, MAP_LABELS } from './masterPlanData'
import './MasterPlanSection.css'

const BASE_REST_Y = 0.42

function getDefaultCameraPosition(width) {
  if (width < 600) {
    return new THREE.Vector3(0, 16.8, 1.85)
  }
  if (width < 1024) {
    return new THREE.Vector3(0, 14.8, 1.6)
  }
  return new THREE.Vector3(0, 13.6, 1.45)
}

function createPolygonShape(points) {
  const shape = new THREE.Shape()
  points.forEach(([x, z], idx) => {
    // After mesh.rotation.x = -PI/2, local (x, y) maps to world (x, -y).
    // Passing (x, -z) places the vertex at world (x, z).
    if (idx === 0) shape.moveTo(x, -z)
    else shape.lineTo(x, -z)
  })
  shape.closePath()
  return shape
}

function createArcSectorShape(cx, cz, innerR, outerR, startAngle, endAngle) {
  const shape = new THREE.Shape()
  const steps = 16
  for (let i = 0; i <= steps; i += 1) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps
    const x = cx + Math.cos(a) * outerR
    const y = -(cz + Math.sin(a) * outerR)
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  for (let i = steps; i >= 0; i -= 1) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps
    const x = cx + Math.cos(a) * innerR
    const y = -(cz + Math.sin(a) * innerR)
    shape.lineTo(x, y)
  }
  shape.closePath()
  return shape
}

/**
 * Interactive 3D Master Plan section placed immediately below IndustrialLandscapeSection.
 * Built in the same architectural 3D style as DholeraMapSection (beveled extruded slabs
 * with crisp edge lines on a clean light-grey plinth), with a centered editorial header
 * matching the section above and an interactive left-side Legend.
 */
export function MasterPlanSection() {
  const sectionRef = useRef(null)
  const mountRef = useRef(null)
  const labelRefs = useRef({})
  const pinRef = useRef(null)

  const activeLegendIdRef = useRef(null)
  const hasAnimatedInRef = useRef(false)

  const [activeLegendId, setActiveLegendId] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const activeItem = LEGEND_ITEMS.find((item) => item.id === activeLegendId) || null

  const setLegendSelection = useCallback((id) => {
    activeLegendIdRef.current = id
    setActiveLegendId(id)
  }, [])

  useEffect(() => {
    const container = mountRef.current
    const section = sectionRef.current
    if (!container || !section) return undefined

    const width = container.clientWidth || 860
    const height = container.clientHeight || 580

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.copy(getDefaultCameraPosition(width))

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.06
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    // Architectural studio lighting matching DholeraMapSection
    const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xd8dee9, 1.05)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.45)
    keyLight.position.set(10, 18, 11)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 2048
    keyLight.shadow.mapSize.height = 2048
    keyLight.shadow.camera.near = 2
    keyLight.shadow.camera.far = 45
    keyLight.shadow.camera.left = -10
    keyLight.shadow.camera.right = 10
    keyLight.shadow.camera.top = 10
    keyLight.shadow.camera.bottom = -10
    keyLight.shadow.bias = -0.0006
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.45)
    fillLight.position.set(-10, 8, -9)
    scene.add(fillLight)

    // Subtle shadow-receiving presentation plane
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 32),
      new THREE.ShadowMaterial({ opacity: 0.1 })
    )
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -0.01
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    // Root map group (rotated -90 deg so the master plan renders straight portrait top-down)
    const planGroup = new THREE.Group()
    planGroup.scale.setScalar(1.2)
    planGroup.rotation.y = -Math.PI / 2
    scene.add(planGroup)

    // 1. Light Grey Base Plinth (same style as DholeraMapSection SIR base)
    const baseShape = createPolygonShape([
      [-4.2, -2.95],
      [4.2, -2.95],
      [4.2, 2.75],
      [-4.2, 2.75],
    ])
    const baseGeom = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 2,
    })
    const baseMesh = new THREE.Mesh(
      baseGeom,
      new THREE.MeshStandardMaterial({
        color: '#e6ebf0',
        roughness: 0.78,
        metalness: 0.03,
      })
    )
    baseMesh.rotation.x = -Math.PI / 2
    baseMesh.castShadow = true
    baseMesh.receiveShadow = true
    planGroup.add(baseMesh)

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    const interactiveMeshes = []

    const addExtrudedSlab = (
      shape,
      legendId,
      color,
      {
        depth = 0.46,
        bevelThickness = 0.04,
        bevelSize = 0.024,
        baseY = BASE_REST_Y,
        hoverLift = 0.28,
        edgeOpacity = 0.45,
        roughness = 0.46,
      } = {}
    ) => {
      const geom = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness,
        bevelSize,
        bevelSegments: 2,
        curveSegments: 20,
      })
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness: 0.06,
        emissive: new THREE.Color(color),
        emissiveIntensity: 0,
      })
      const mesh = new THREE.Mesh(geom, mat)
      mesh.rotation.x = -Math.PI / 2
      mesh.position.y = prefersReducedMotion ? baseY : -0.1
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.userData = {
        legendId,
        baseY,
        hoverLift,
      }

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geom, 35),
        new THREE.LineBasicMaterial({
          color: '#18181b',
          transparent: true,
          opacity: edgeOpacity,
        })
      )
      mesh.add(edges)

      planGroup.add(mesh)
      interactiveMeshes.push(mesh)
      return mesh
    }

    // 2. FUTURE EXPANSION GREEN PARCELS (Top-center, Mid-left, Bottom-left)
    const futureParcels = [
      [
        [-1.3, -2.78],
        [0.82, -2.52],
        [0.78, -1.55],
        [-0.3, -1.55],
        [-1.12, -1.95],
      ],
      [
        [-3.98, -0.82],
        [-2.42, -0.76],
        [-2.45, 0.72],
        [-3.98, 0.72],
      ],
      [
        [-3.98, 1.24],
        [0.48, 1.24],
        [0.48, 2.52],
        [-3.98, 2.52],
      ],
    ]
    futureParcels.forEach((pts) => {
      addExtrudedSlab(createPolygonShape(pts), 'future-expansion', '#7cb342', {
        depth: 0.36,
        roughness: 0.58,
      })
    })

    // 3. PHASE 1 SEMICIRCULAR RADIAL PLOTS (Center-left, bounded cleanly inside roads)
    const radialCenter = { x: -0.72, z: 0.35 }
    const arcRings = [
      { inner: 0.62, outer: 0.88, count: 12, color: '#f5b727' },
      { inner: 0.98, outer: 1.24, count: 16, color: '#f7c443' },
      { inner: 1.34, outer: 1.6, count: 20, color: '#f0ab1a' },
    ]
    arcRings.forEach((ring) => {
      const startDeg = Math.PI * 1.03
      const endDeg = Math.PI * 1.94
      const totalSpan = endDeg - startDeg
      const gap = 0.02
      const segSpan = (totalSpan - gap * (ring.count - 1)) / ring.count

      for (let i = 0; i < ring.count; i += 1) {
        const a0 = startDeg + i * (segSpan + gap)
        const a1 = a0 + segSpan
        const shape = createArcSectorShape(
          radialCenter.x,
          radialCenter.z,
          ring.inner,
          ring.outer,
          a0,
          a1
        )
        addExtrudedSlab(shape, 'phase-1', ring.color, {
          depth: 0.48,
          bevelThickness: 0.03,
          bevelSize: 0.015,
          edgeOpacity: 0.42,
        })
      }
    })

    // Curved 12.00 M WIDE ROADS between radial rings
    const roadArcs = [
      { inner: 0.89, outer: 0.97 },
      { inner: 1.25, outer: 1.33 },
    ]
    roadArcs.forEach((rArc) => {
      const shape = createArcSectorShape(
        radialCenter.x,
        radialCenter.z,
        rArc.inner,
        rArc.outer,
        Math.PI * 1.02,
        Math.PI * 1.95
      )
      addExtrudedSlab(shape, 'road-12m', '#4b5563', {
        depth: 0.32,
        bevelThickness: 0.015,
        bevelSize: 0.01,
        hoverLift: 0.16,
        edgeOpacity: 0.35,
      })
    })

    // 4. COMMUNITY LIFE & LEISURE CENTRE (Teardrop green park + water + clubhouse)
    const parkShape = new THREE.Shape()
    parkShape.absellipse(-0.68, -0.4, 0.52, 0.42, 0, Math.PI * 2, false, 0)
    addExtrudedSlab(parkShape, 'community-centre', '#34a853', {
      depth: 0.42,
      hoverLift: 0.3,
    })

    const waterShape = new THREE.Shape()
    waterShape.absellipse(-0.88, -0.4, 0.2, 0.15, 0, Math.PI * 2, false, 0)
    addExtrudedSlab(waterShape, 'community-centre', '#38bdf8', {
      depth: 0.47,
      bevelThickness: 0.02,
      bevelSize: 0.01,
      hoverLift: 0.3,
    })

    const clubShape = new THREE.Shape()
    clubShape.absellipse(-0.48, -0.42, 0.19, 0.18, 0, Math.PI * 2, false, 0)
    addExtrudedSlab(clubShape, 'community-centre', '#f59e0b', {
      depth: 0.56,
      hoverLift: 0.32,
    })

    // 5. COMMERCIAL LAND-02 (Lavender C-42..C-46 block at top-left of right grid)
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 2; c += 1) {
        const x0 = 1.24 + c * 0.44
        const z0 = -2.62 + r * 0.32
        const shape = createPolygonShape([
          [x0, z0],
          [x0 + 0.38, z0],
          [x0 + 0.38, z0 + 0.25],
          [x0, z0 + 0.25],
        ])
        addExtrudedSlab(shape, 'commercial-02', '#a78bfa', {
          depth: 0.5,
          bevelThickness: 0.03,
          bevelSize: 0.015,
        })
      }
    }

    // 6. RIGHT-SIDE PHASE 1 GRID PLOTS
    const gridRows = [
      { z: -2.62, startX: 2.22, cols: 6 },
      { z: -2.3, startX: 2.22, cols: 6 },
      { z: -1.82, startX: 1.24, cols: 9 },
      { z: -1.5, startX: 1.24, cols: 9 },
      { z: -1.02, startX: 1.24, cols: 9 },
      { z: -0.7, startX: 1.24, cols: 9 },
      { z: -0.22, startX: 1.28, cols: 8 },
      { z: 0.1, startX: 1.28, cols: 8 },
      { z: 0.56, startX: 1.32, cols: 7 },
    ]
    gridRows.forEach((row) => {
      for (let i = 0; i < row.cols; i += 1) {
        if (Math.abs(row.z - -0.7) < 0.25 && i >= 3 && i <= 4) continue
        const x0 = row.startX + i * 0.28
        const z0 = row.z
        const shape = createPolygonShape([
          [x0, z0],
          [x0 + 0.23, z0],
          [x0 + 0.23, z0 + 0.25],
          [x0, z0 + 0.25],
        ])
        addExtrudedSlab(shape, 'phase-1', '#f5b727', {
          depth: 0.46,
          bevelThickness: 0.025,
          bevelSize: 0.012,
        })
      }
    })

    // 7. SCO PLOTS / COMMERCIAL LAND-01 (Bottom-right block below 18m/60m road)
    const scoBaseShape = createPolygonShape([
      [0.82, 1.32],
      [2.16, 1.58],
      [1.94, 2.48],
      [0.7, 2.22],
    ])
    addExtrudedSlab(scoBaseShape, 'commercial-01', '#c88d55', {
      depth: 0.44,
      hoverLift: 0.28,
    })

    // 8. ROAD NETWORK (9m, 18m, 60m, SH-40)
    const road9mZ = [-2.01, -1.21, -0.41, 0.37]
    road9mZ.forEach((rz) => {
      const shape = createPolygonShape([
        [1.22, rz],
        [3.68, rz],
        [3.68, rz + 0.12],
        [1.22, rz + 0.12],
      ])
      addExtrudedSlab(shape, 'road-9m', '#6b7280', {
        depth: 0.3,
        bevelThickness: 0.012,
        bevelSize: 0.008,
        hoverLift: 0.16,
      })
    })

    // 18.00 M WIDE ROAD (Horizontal boulevard + vertical spine)
    const road18mH = createPolygonShape([
      [-3.98, 0.88],
      [1.08, 0.88],
      [1.08, 1.12],
      [-3.98, 1.12],
    ])
    addExtrudedSlab(road18mH, 'road-18m', '#374151', {
      depth: 0.32,
      bevelThickness: 0.015,
      bevelSize: 0.01,
      hoverLift: 0.18,
    })

    const road18mV = createPolygonShape([
      [0.9, -2.68],
      [1.12, -2.68],
      [1.12, 1.12],
      [0.9, 1.12],
    ])
    addExtrudedSlab(road18mV, 'road-18m', '#374151', {
      depth: 0.32,
      bevelThickness: 0.015,
      bevelSize: 0.01,
      hoverLift: 0.18,
    })

    // 60.00 M WIDE MASTER PLAN ROAD (Diagonal wide avenue)
    const masterRoadShape = createPolygonShape([
      [1.06, 0.96],
      [3.88, 1.92],
      [3.76, 2.24],
      [0.96, 1.26],
    ])
    addExtrudedSlab(masterRoadShape, 'road-60m', '#1f2937', {
      depth: 0.34,
      bevelThickness: 0.018,
      bevelSize: 0.012,
      hoverLift: 0.2,
    })

    // GUJARAT STATE HIGHWAY – SH-40 (Bottom-right diagonal highway + white center line)
    const sh40Shape = createPolygonShape([
      [2.32, 2.66],
      [3.92, 1.48],
      [4.12, 1.76],
      [2.54, 2.94],
    ])
    addExtrudedSlab(sh40Shape, 'sh-40', '#18181b', {
      depth: 0.38,
      bevelThickness: 0.02,
      bevelSize: 0.014,
      hoverLift: 0.22,
    })
    const sh40Line = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.02, 0.035),
      new THREE.MeshBasicMaterial({ color: '#ffffff' })
    )
    sh40Line.position.set(3.22, 0.81, 2.21)
    sh40Line.rotation.y = 0.64
    planGroup.add(sh40Line)

    // OrbitControls (drag rotation only, zoom disabled so page scroll stays normal)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enableZoom = false
    controls.enablePan = false
    controls.rotateSpeed = 0.72
    controls.minPolarAngle = 0.05
    controls.maxPolarAngle = Math.PI / 2.2
    controls.target.set(0, 0.45, 0)
    controls.update()

    const handleControlStart = () => setIsDragging(true)
    const handleControlEnd = () => setIsDragging(false)
    controls.addEventListener('start', handleControlStart)
    controls.addEventListener('end', handleControlEnd)

    // Entrance animation
    const triggerEntrance = () => {
      if (hasAnimatedInRef.current) return
      hasAnimatedInRef.current = true
      if (prefersReducedMotion) return

      interactiveMeshes.forEach((mesh, idx) => {
        gsap.to(mesh.position, {
          y: mesh.userData.baseY,
          duration: 0.7,
          delay: Math.min(idx * 0.005, 0.42),
          ease: 'back.out(1.2)',
        })
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerEntrance()
        }
      },
      { threshold: 0.18 }
    )
    observer.observe(section)

    // Raycasting
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2()
    let pointerDownPos = null

    const pickLegend = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointerNDC, camera)
      const hits = raycaster.intersectObjects(interactiveMeshes, false)
      return hits.length > 0 ? hits[0].object.userData.legendId : null
    }

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return
      const hitId = pickLegend(e.clientX, e.clientY)
      if (hitId !== activeLegendIdRef.current) {
        setLegendSelection(hitId)
      }
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab'
    }

    const handlePointerLeave = () => {
      if (activeLegendIdRef.current !== null) {
        setLegendSelection(null)
      }
      renderer.domElement.style.cursor = 'grab'
    }

    const handlePointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY }
    }

    const handlePointerUp = (e) => {
      if (!pointerDownPos) return
      const moved = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      )
      pointerDownPos = null
      if (moved > 8) return
      if (e.pointerType === 'touch') {
        const hitId = pickLegend(e.clientX, e.clientY)
        setLegendSelection(hitId === activeLegendIdRef.current ? null : hitId)
      }
    }

    const domEl = renderer.domElement
    domEl.addEventListener('pointermove', handlePointerMove)
    domEl.addEventListener('pointerleave', handlePointerLeave)
    domEl.addEventListener('pointerdown', handlePointerDown)
    domEl.addEventListener('pointerup', handlePointerUp)

    const handleResize = () => {
      const nextW = container.clientWidth || 860
      const nextH = container.clientHeight || 580
      camera.aspect = nextW / nextH
      camera.updateProjectionMatrix()
      renderer.setSize(nextW, nextH)
    }
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const projVec = new THREE.Vector3()
    const projectToScreen = (localVec, el) => {
      if (!el) return
      const w = container.clientWidth
      const h = container.clientHeight
      projVec.copy(localVec)
      planGroup.localToWorld(projVec)
      projVec.project(camera)
      if (projVec.z > 1) {
        el.style.opacity = '0'
        return
      }
      const sx = (projVec.x * 0.5 + 0.5) * w
      const sy = (-projVec.y * 0.5 + 0.5) * h
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`
      el.style.opacity = '1'
    }

    const labelAnchors = MAP_LABELS.map((lbl) => ({
      id: lbl.id,
      vec: new THREE.Vector3(...lbl.anchor),
    }))

    const pinAnchors = LEGEND_ITEMS.reduce((acc, item) => {
      acc[item.id] = new THREE.Vector3(...item.anchor)
      return acc
    }, {})

    let rafId = null
    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      controls.update()

      const currentId = activeLegendIdRef.current

      interactiveMeshes.forEach((mesh) => {
        const isActive = mesh.userData.legendId === currentId
        const targetY = isActive
          ? mesh.userData.baseY + mesh.userData.hoverLift
          : mesh.userData.baseY
        const targetEmissive = isActive ? 0.26 : 0

        if (hasAnimatedInRef.current || prefersReducedMotion) {
          mesh.position.y += (targetY - mesh.position.y) * 0.14
        }
        mesh.material.emissiveIntensity +=
          (targetEmissive - mesh.material.emissiveIntensity) * 0.14
      })

      labelAnchors.forEach(({ id, vec }) => {
        projectToScreen(vec, labelRefs.current[id])
      })

      if (currentId && pinAnchors[currentId] && pinRef.current) {
        projectToScreen(pinAnchors[currentId], pinRef.current)
      }

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      observer.disconnect()
      resizeObserver.disconnect()
      controls.removeEventListener('start', handleControlStart)
      controls.removeEventListener('end', handleControlEnd)
      domEl.removeEventListener('pointermove', handlePointerMove)
      domEl.removeEventListener('pointerleave', handlePointerLeave)
      domEl.removeEventListener('pointerdown', handlePointerDown)
      domEl.removeEventListener('pointerup', handlePointerUp)
      controls.dispose()
      renderer.dispose()
      if (domEl.parentNode === container) {
        container.removeChild(domEl)
      }
    }
  }, [setLegendSelection])

  return (
    <section
      ref={sectionRef}
      id="master-plan"
      className="master-plan-section"
      aria-labelledby="master-plan-heading"
    >
      {/* TOP CENTERED HEADER (MATCHES SECTION ABOVE) */}
      <header className="master-plan-header">
        <h2 id="master-plan-heading" className="master-plan-heading">
          A plan you can read from above.
        </h2>
        <p className="master-plan-description">
          Clear roads. Defined plots. Green pockets. Community zones. A plotted
          address designed with order beneath it.
        </p>
      </header>

      <div className="master-plan-container">
        {/* LEFT COLUMN: INTERACTIVE LEGEND */}
        <div className="master-plan-left">
          <div className="master-plan-legend-wrap">
            <h3 className="master-plan-legend-title">LEGEND</h3>

            <ul className="master-plan-legend-list">
              {LEGEND_ITEMS.map((item) => {
                const isActive = activeLegendId === item.id
                return (
                  <li key={item.id} className="master-plan-legend-item">
                    <button
                      type="button"
                      className={`master-plan-legend-btn${
                        isActive ? ' is-active' : ''
                      }`}
                      onMouseEnter={() => setLegendSelection(item.id)}
                      onMouseLeave={() => setLegendSelection(null)}
                      onFocus={() => setLegendSelection(item.id)}
                      onBlur={() => setLegendSelection(null)}
                      onClick={() =>
                        setLegendSelection(isActive ? null : item.id)
                      }
                    >
                      <span
                        className="master-plan-legend-swatch"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span className="master-plan-legend-label">
                        {item.label}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE 3D MASTER PLAN MODEL (DHOLERA MAP STYLE) */}
        <div className="master-plan-right">
          <div
            ref={mountRef}
            className={`master-plan-canvas${
              isDragging ? ' is-dragging' : ''
            }`}
            aria-label="Interactive 3D Master Plan Model"
          />

          {/* Crisp 3D-projected landmark tags */}
          <div className="master-plan-overlay" aria-hidden="true">
            {MAP_LABELS.map((lbl) => (
              <span
                key={lbl.id}
                ref={(el) => {
                  if (el) labelRefs.current[lbl.id] = el
                }}
                className={`master-plan-tag${
                  activeLegendId === lbl.legendId ? ' is-highlighted' : ''
                }`}
              >
                {lbl.text}
              </span>
            ))}

            {/* Hover pin point + connecting line + info card */}
            {activeItem && (
              <div ref={pinRef} className="master-plan-pin">
                <span className="master-plan-pin__dot" />
                <span className="master-plan-pin__line" />
                <div className="master-plan-pin__card">
                  <span className="master-plan-pin__title">
                    {activeItem.label}
                  </span>
                  <span className="master-plan-pin__detail">
                    {activeItem.detail}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MasterPlanSection
