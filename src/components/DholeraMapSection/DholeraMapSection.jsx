import { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import gsap from 'gsap'
import {
  AIRPORT_TARGET_UV,
  AIRPORT_UV,
  DEVELOPMENT_PHASES,
  EXPRESSWAY_END_UV,
  EXPRESSWAY_START_UV,
  SIR_BASE_UV,
  TP_ZONES,
  uvToMapXY,
} from './dholeraMapData'
import './DholeraMapSection.css'

const BASE_REST_Y = 0.42
const HOVER_LIFT_Y = 0.85
const MODEL_SCALE = 0.55

function createPolygonShape(uvPoints) {
  const shape = new THREE.Shape()
  uvPoints.forEach((uv, idx) => {
    const [x, y] = uvToMapXY(uv)
    if (idx === 0) {
      shape.moveTo(x, y)
    } else {
      shape.lineTo(x, y)
    }
  })
  shape.closePath()
  return shape
}

function getDefaultCameraPosition(width) {
  if (width < 600) {
    return new THREE.Vector3(0.3, 12.2, 9.4)
  }
  if (width < 1024) {
    return new THREE.Vector3(0.3, 10.0, 7.6)
  }
  return new THREE.Vector3(0.35, 8.4, 6.4)
}

/**
 * Interactive 3D Dholera SIR Development Plan Master Map.
 * Placed immediately below AmenitiesSection.
 */
export function DholeraMapSection() {
  const sectionRef = useRef(null)
  const mountRef = useRef(null)
  const labelRefs = useRef({})
  const airportLabelRef = useRef(null)
  const expresswayTopLabelRef = useRef(null)
  const expresswayBottomLabelRef = useRef(null)
  const tooltipRef = useRef(null)
  const phaseCalloutRef = useRef(null)

  const activeZoneIdRef = useRef(null)
  const hoveredPhaseIdRef = useRef(null)
  const hasAnimatedInRef = useRef(false)

  const [activeZoneId, setActiveZoneId] = useState(null)
  const [hoveredPhaseId, setHoveredPhaseId] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const activeZone = TP_ZONES.find((z) => z.id === activeZoneId) || null
  const hoveredPhase =
    DEVELOPMENT_PHASES.find((p) => p.id === hoveredPhaseId) || null

  const setZoneSelection = useCallback((id) => {
    activeZoneIdRef.current = id
    setActiveZoneId(id)
  }, [])

  const setPhaseHover = useCallback((id) => {
    hoveredPhaseIdRef.current = id
    setHoveredPhaseId(id)
  }, [])

  useEffect(() => {
    const container = mountRef.current
    const section = sectionRef.current
    if (!container || !section) return undefined

    const width = container.clientWidth || 960
    const height = container.clientHeight || 600

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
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

    // Architectural studio lighting + soft shadows
    const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xd8dee9, 1.05)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.45)
    keyLight.position.set(10, 18, 11)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 2048
    keyLight.shadow.mapSize.height = 2048
    keyLight.shadow.camera.near = 2
    keyLight.shadow.camera.far = 45
    keyLight.shadow.camera.left = -11
    keyLight.shadow.camera.right = 11
    keyLight.shadow.camera.top = 11
    keyLight.shadow.camera.bottom = -11
    keyLight.shadow.bias = -0.0006
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.45)
    fillLight.position.set(-10, 8, -9)
    scene.add(fillLight)

    // Subtle shadow-receiving presentation plane on pure white background
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ opacity: 0.1 })
    )
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -0.01
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    // Root map group (slightly reduced scale so full model fits comfortably)
    const mapGroup = new THREE.Group()
    mapGroup.scale.setScalar(MODEL_SCALE)
    scene.add(mapGroup)

    // 1. Light Grey Surrounding Dholera SIR Base Plinth (clean, borderless)
    const baseShape = createPolygonShape(SIR_BASE_UV)
    const baseGeom = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 2,
    })
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#e6ebf0',
      roughness: 0.78,
      metalness: 0.03,
    })
    const baseMesh = new THREE.Mesh(baseGeom, baseMat)
    baseMesh.rotation.x = -Math.PI / 2
    baseMesh.castShadow = true
    baseMesh.receiveShadow = true
    mapGroup.add(baseMesh)

    // 2. Interactive TP Zones & Activation Area
    const zoneMeshes = []
    const zoneAnchorMap = {}
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    TP_ZONES.forEach((zone) => {
      const shape = createPolygonShape(zone.polygonUV)
      const geom = new THREE.ExtrudeGeometry(shape, {
        depth: 0.72,
        bevelEnabled: true,
        bevelThickness: 0.055,
        bevelSize: 0.03,
        bevelSegments: 3,
      })
      const mat = new THREE.MeshStandardMaterial({
        color: zone.color,
        roughness: 0.45,
        metalness: 0.06,
        emissive: new THREE.Color(zone.hoverEmissive),
        emissiveIntensity: 0,
      })

      const mesh = new THREE.Mesh(geom, mat)
      mesh.rotation.x = -Math.PI / 2
      mesh.position.y = prefersReducedMotion ? BASE_REST_Y : -0.15
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.userData = {
        zoneId: zone.id,
        targetY: BASE_REST_Y,
        targetEmissive: 0,
      }

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geom, 35),
        new THREE.LineBasicMaterial({
          color: '#18181b',
          transparent: true,
          opacity: 0.55,
        })
      )
      mesh.add(edges)

      mapGroup.add(mesh)
      zoneMeshes.push(mesh)

      const [lx, ly] = uvToMapXY(zone.labelUV)
      // In world coords after rotation.x = -PI/2: worldX = lx, worldZ = -ly
      zoneAnchorMap[zone.id] = new THREE.Vector3(lx, 1.24, -ly)
    })

    // 3. Ahmedabad-Dholera-Bhavnagar Expressway + Green Corridor
    const [ex1x, ex1y] = uvToMapXY(EXPRESSWAY_START_UV)
    const [ex2x, ex2y] = uvToMapXY(EXPRESSWAY_END_UV)
    const wx1 = ex1x
    const wz1 = -ex1y
    const wx2 = ex2x
    const wz2 = -ex2y

    const dx = wx2 - wx1
    const dz = wz2 - wz1
    const expresswayLength = Math.hypot(dx, dz)
    const expresswayAngle = Math.atan2(dz, dx)

    const expresswayGroup = new THREE.Group()
    expresswayGroup.position.set((wx1 + wx2) / 2, 0, (wz1 + wz2) / 2)
    expresswayGroup.rotation.y = -expresswayAngle

    // Green buffer corridor flanking the expressway
    const corridorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(expresswayLength * 0.88, 0.22, 0.86),
      new THREE.MeshStandardMaterial({
        color: '#1e8a2c',
        roughness: 0.65,
        metalness: 0.04,
      })
    )
    corridorMesh.position.y = 1.1
    corridorMesh.castShadow = true
    corridorMesh.receiveShadow = true
    expresswayGroup.add(corridorMesh)

    // Dark asphalt expressway
    const roadMesh = new THREE.Mesh(
      new THREE.BoxGeometry(expresswayLength * 1.02, 0.26, 0.34),
      new THREE.MeshStandardMaterial({
        color: '#18181b',
        roughness: 0.55,
        metalness: 0.12,
      })
    )
    roadMesh.position.y = 1.14
    roadMesh.castShadow = true
    roadMesh.receiveShadow = true
    expresswayGroup.add(roadMesh)

    // Crisp white center median line
    const centerLine = new THREE.Mesh(
      new THREE.BoxGeometry(expresswayLength * 1.0, 0.02, 0.035),
      new THREE.MeshBasicMaterial({ color: '#ffffff' })
    )
    centerLine.position.y = 1.28
    expresswayGroup.add(centerLine)

    mapGroup.add(expresswayGroup)

    // 4. Dholera International Airport 3D Marker & Connector Line
    const [ax, ay] = uvToMapXY(AIRPORT_UV)
    const [atx, aty] = uvToMapXY(AIRPORT_TARGET_UV)

    const airportPedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.52, 32),
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.35,
        metalness: 0.3,
      })
    )
    airportPedestal.position.set(ax, 0.26, -ay)
    airportPedestal.castShadow = true
    mapGroup.add(airportPedestal)

    const airportRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.025, 12, 32),
      new THREE.MeshStandardMaterial({
        color: '#c69c4d',
        roughness: 0.3,
        metalness: 0.6,
      })
    )
    airportRing.rotation.x = Math.PI / 2
    airportRing.position.set(ax, 0.52, -ay)
    mapGroup.add(airportRing)

    const connectorPoints = [
      new THREE.Vector3(ax, 0.45, -ay),
      new THREE.Vector3(atx, 1.15, -aty),
    ]
    const connectorLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(connectorPoints),
      new THREE.LineBasicMaterial({
        color: '#334155',
        transparent: true,
        opacity: 0.75,
      })
    )
    mapGroup.add(connectorLine)

    // OrbitControls for smooth 3D rotation (zoom disabled so page scrolls normally)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.065
    controls.enableRotate = true
    controls.enableZoom = false
    controls.enablePan = false
    controls.minPolarAngle = 0.18
    controls.maxPolarAngle = Math.PI / 2.2
    controls.minDistance = 5.5
    controls.maxDistance = 20
    controls.target.set(0, 0.55, 0.15)
    controls.update()

    const handleControlStart = () => setIsDragging(true)
    const handleControlEnd = () => setIsDragging(false)
    controls.addEventListener('start', handleControlStart)
    controls.addEventListener('end', handleControlEnd)

    // Entrance animation when scrolled into view
    const triggerEntrance = () => {
      if (hasAnimatedInRef.current) return
      hasAnimatedInRef.current = true
      if (prefersReducedMotion) return

      zoneMeshes.forEach((mesh, index) => {
        gsap.to(mesh.position, {
          y: BASE_REST_Y,
          duration: 0.75,
          delay: index * 0.065,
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

    // Raycasting for hover & touch tap
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2()
    let pointerDownPos = null

    const pickZone = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointerNDC, camera)
      const hits = raycaster.intersectObjects(zoneMeshes, false)
      return hits.length > 0 ? hits[0].object.userData.zoneId : null
    }

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return
      const hitId = pickZone(e.clientX, e.clientY)
      if (hitId !== activeZoneIdRef.current) {
        setZoneSelection(hitId)
      }
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab'
    }

    const handlePointerLeave = () => {
      if (activeZoneIdRef.current !== null) {
        setZoneSelection(null)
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

      // Support tap-to-select on touch devices (and click on desktop)
      if (e.pointerType === 'touch') {
        const hitId = pickZone(e.clientX, e.clientY)
        setZoneSelection(hitId === activeZoneIdRef.current ? null : hitId)
      }
    }

    const domEl = renderer.domElement
    domEl.addEventListener('pointermove', handlePointerMove)
    domEl.addEventListener('pointerleave', handlePointerLeave)
    domEl.addEventListener('pointerdown', handlePointerDown)
    domEl.addEventListener('pointerup', handlePointerUp)

    // Resize observer
    const handleResize = () => {
      const nextW = container.clientWidth || 960
      const nextH = container.clientHeight || 600
      camera.aspect = nextW / nextH
      camera.updateProjectionMatrix()
      renderer.setSize(nextW, nextH)
    }
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    // Projection helper for crisp 2D HTML labels anchored to 3D points
    const projVec = new THREE.Vector3()
    const projectToScreen = (localVec, el, offsetX = 0, offsetY = 0) => {
      if (!el) return
      const w = container.clientWidth
      const h = container.clientHeight
      projVec.copy(localVec)
      mapGroup.localToWorld(projVec)
      projVec.project(camera)
      if (projVec.z > 1) {
        el.style.opacity = '0'
        return
      }
      const sx = (projVec.x * 0.5 + 0.5) * w + offsetX
      const sy = (-projVec.y * 0.5 + 0.5) * h + offsetY
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`
      el.style.opacity = '1'
    }

    const airportAnchor = new THREE.Vector3(ax, 0.7, -ay)
    const expresswayTopAnchor = new THREE.Vector3(wx1, 1.42, wz1)
    const expresswayBottomAnchor = new THREE.Vector3(wx2, 1.42, wz2)

    const phaseAnchorMap = {}
    DEVELOPMENT_PHASES.forEach((phase) => {
      const [px, py] = uvToMapXY(phase.pinUV)
      phaseAnchorMap[phase.id] = new THREE.Vector3(px, 1.2, -py)
    })

    let rafId = null
    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      controls.update()

      const currentActive = activeZoneIdRef.current

      // Smooth elevation & glow per TP zone
      zoneMeshes.forEach((mesh) => {
        const isActive = mesh.userData.zoneId === currentActive
        const targetY = isActive ? HOVER_LIFT_Y : BASE_REST_Y
        const targetEmissive = isActive ? 0.26 : 0

        if (hasAnimatedInRef.current || prefersReducedMotion) {
          mesh.position.y += (targetY - mesh.position.y) * 0.14
        }
        mesh.material.emissiveIntensity +=
          (targetEmissive - mesh.material.emissiveIntensity) * 0.14

        const anchor = zoneAnchorMap[mesh.userData.zoneId]
        if (anchor) {
          anchor.y = mesh.position.y + 0.84
          projectToScreen(anchor, labelRefs.current[mesh.userData.zoneId])
        }
      })

      projectToScreen(airportAnchor, airportLabelRef.current, 0, -24)
      projectToScreen(expresswayTopAnchor, expresswayTopLabelRef.current, 0, -22)
      projectToScreen(
        expresswayBottomAnchor,
        expresswayBottomLabelRef.current,
        0,
        24
      )

      // Position floating tooltip near active zone
      const tooltipEl = tooltipRef.current
      if (tooltipEl && currentActive && zoneAnchorMap[currentActive]) {
        const w = container.clientWidth
        const h = container.clientHeight
        projVec.copy(zoneAnchorMap[currentActive])
        mapGroup.localToWorld(projVec)
        projVec.project(camera)
        const rawX = (projVec.x * 0.5 + 0.5) * w
        const rawY = (-projVec.y * 0.5 + 0.5) * h
        const clampedX = Math.max(130, Math.min(w - 130, rawX))
        const clampedY = Math.max(90, Math.min(h - 90, rawY - 58))
        tooltipEl.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) translate(-50%, -100%)`
      }

      // Position phase-box hover pin point & connecting line callout on the 3D map
      const phaseCalloutEl = phaseCalloutRef.current
      const currentPhaseId = hoveredPhaseIdRef.current
      if (phaseCalloutEl && currentPhaseId && phaseAnchorMap[currentPhaseId]) {
        const w = container.clientWidth
        const h = container.clientHeight
        projVec.copy(phaseAnchorMap[currentPhaseId])
        mapGroup.localToWorld(projVec)
        projVec.project(camera)
        if (projVec.z <= 1) {
          const sx = (projVec.x * 0.5 + 0.5) * w
          const sy = (-projVec.y * 0.5 + 0.5) * h
          phaseCalloutEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`
        }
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
  }, [setZoneSelection])

  return (
    <section
      ref={sectionRef}
      className="dholera-map-section"
      aria-labelledby="dholera-map-heading"
    >
      <div className="dholera-map-section__container">
        <header className="dholera-map-section__header">
          <p className="dholera-map-section__eyebrow">Master Plan</p>
          <h2 id="dholera-map-heading" className="dholera-map-section__heading">
            Dholera SIR Development Plan
          </h2>
        </header>

        <div className="dholera-map-stage">
          <div
            ref={mountRef}
            className={`dholera-map-canvas ${isDragging ? 'is-dragging' : ''}`}
            aria-label="Interactive 3D Dholera Development Plan Map"
          />

          {/* 3D-Projected Labels */}
          <div className="dholera-map-labels" aria-hidden="true">
            {TP_ZONES.map((zone) => (
              <div
                key={zone.id}
                ref={(el) => {
                  labelRefs.current[zone.id] = el
                }}
                className={`dholera-zone-label ${
                  activeZoneId === zone.id ? 'is-active' : ''
                } ${zone.id === 'activation' ? 'is-light' : ''}`}
              >
                {zone.name}
              </div>
            ))}

            <div
              ref={airportLabelRef}
              className="dholera-landmark-label dholera-landmark-label--airport"
            >
              <span className="dholera-airport-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                </svg>
              </span>
              <span>Dholera International Airport</span>
            </div>

            <div
              ref={expresswayTopLabelRef}
              className="dholera-landmark-label dholera-landmark-label--expressway"
            >
              Ahmedabad-Dholera-Bhavnagar Expressway (2022)
            </div>

            <div
              ref={expresswayBottomLabelRef}
              className="dholera-landmark-label dholera-landmark-label--expressway"
            >
              Ahmedabad-Dholera-Bhavnagar Expressway (2022)
            </div>
          </div>

          {/* Floating Hover / Tap Info Tooltip */}
          <div
            ref={tooltipRef}
            className={`dholera-map-tooltip ${activeZone ? 'is-visible' : ''}`}
            role="status"
            aria-live="polite"
          >
            {activeZone && (
              <>
                <div className="dholera-map-tooltip__header">
                  <span
                    className="dholera-map-tooltip__swatch"
                    style={{ backgroundColor: activeZone.color }}
                  />
                  <span className="dholera-map-tooltip__title">
                    {activeZone.name}
                  </span>
                </div>
                <div className="dholera-map-tooltip__metric">
                  {activeZone.metric}
                </div>
                <div className="dholera-map-tooltip__meta">
                  <span>{activeZone.phase}</span>
                  <span>{activeZone.timeline}</span>
                </div>
              </>
            )}
          </div>

          {/* Mobile Anchored Info Card (visible on small screens when tapped) */}
          {activeZone && (
            <div className="dholera-map-mobile-card">
              <div className="dholera-map-mobile-card__top">
                <div className="dholera-map-tooltip__header">
                  <span
                    className="dholera-map-tooltip__swatch"
                    style={{ backgroundColor: activeZone.color }}
                  />
                  <span className="dholera-map-tooltip__title">
                    {activeZone.name}
                  </span>
                </div>
                <button
                  type="button"
                  className="dholera-map-mobile-card__close"
                  onClick={() => setZoneSelection(null)}
                  aria-label="Close zone details"
                >
                  ×
                </button>
              </div>
              <div className="dholera-map-tooltip__metric">
                {activeZone.metric}
              </div>
              <div className="dholera-map-tooltip__meta">
                <span>{activeZone.phase}</span>
                <span>{activeZone.timeline}</span>
              </div>
            </div>
          )}

          {/* Phase Box Hover Pin Point, Connecting Line & Annotation */}
          <div
            ref={phaseCalloutRef}
            className={`dholera-phase-callout ${hoveredPhase ? 'is-visible' : ''}`}
            aria-hidden="true"
          >
            {hoveredPhase && (
              <>
                <span className="dholera-phase-callout__dot" />
                <span className="dholera-phase-callout__line" />
                <div className="dholera-phase-callout__text">
                  {hoveredPhase.calloutLines.map((line, i) => (
                    <span
                      key={line}
                      className={
                        i === 0
                          ? 'dholera-phase-callout__title'
                          : 'dholera-phase-callout__sub'
                      }
                    >
                      {line}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Subtle Interaction Hint */}
          <div className="dholera-map-hint" aria-hidden="true">
            <span className="dholera-map-hint__desktop">
              Drag to rotate · Hover any TP zone
            </span>
            <span className="dholera-map-hint__mobile">
              Drag to rotate · Tap any TP zone
            </span>
          </div>
        </div>

        {/* Development Phases Reference Bar */}
        <div className="dholera-phases-bar" aria-label="Development phases">
          {DEVELOPMENT_PHASES.map((phase) => (
            <div
              key={phase.id}
              className="dholera-phase-card"
              onMouseEnter={() => setPhaseHover(phase.id)}
              onMouseLeave={() => setPhaseHover(null)}
              onFocus={() => setPhaseHover(phase.id)}
              onBlur={() => setPhaseHover(null)}
              tabIndex={0}
            >
              <div className="dholera-phase-card__dots">
                {phase.colors.map((hex) => (
                  <span
                    key={hex}
                    className="dholera-phase-card__dot"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="dholera-phase-card__body">
                <p className="dholera-phase-card__title">{phase.title}</p>
                <p className="dholera-phase-card__sub">
                  {phase.subtitle} · {phase.years}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DholeraMapSection
