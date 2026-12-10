import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import {
  CITIES,
  CONNECTIVITY_ROUTES,
  GULF_KHAMBHAT_UV,
  GULF_KUTCH_UV,
  GUJARAT_LABEL_UV,
  GUJARAT_POLYGON_UV,
  uvToMapXY,
} from './connectivityData'
import './ConnectivitySection.css'

function createPolygonShape(uvPoints) {
  const shape = new THREE.Shape()
  uvPoints.forEach((uv, idx) => {
    const [x, y] = uvToMapXY(uv)
    if (idx === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  })
  shape.closePath()
  return shape
}

function uvToWorldVec(uv, y = 0.54) {
  const [x, mapY] = uvToMapXY(uv)
  return new THREE.Vector3(x, y, -mapY)
}

/**
 * Generates a procedural topographic terrain texture matching the
 * warm sand, olive-sage, and lush green highlands of the Gujarat reference map.
 */
function createGujaratTopographyTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const ctx = canvas.getContext('2d')

  // Base warm olive-sage gradient (sand-olive west -> lush green east)
  const bgGrad = ctx.createLinearGradient(0, 0, 1024, 900)
  bgGrad.addColorStop(0, '#d5d494')
  bgGrad.addColorStop(0.45, '#c4cf7d')
  bgGrad.addColorStop(0.78, '#9ec05a')
  bgGrad.addColorStop(1, '#7ea846')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, 1024, 1024)

  // Soft topographic elevation patches
  const patches = [
    { x: 260, y: 310, r: 220, color: 'rgba(235, 224, 168, 0.55)' }, // Kutch desert-sand
    { x: 340, y: 580, r: 190, color: 'rgba(220, 212, 145, 0.45)' }, // Saurashtra plains
    { x: 740, y: 420, r: 240, color: 'rgba(130, 178, 68, 0.5)' },   // East hills
    { x: 650, y: 740, r: 210, color: 'rgba(104, 158, 52, 0.55)' },  // South Gujarat green
    { x: 520, y: 480, r: 160, color: 'rgba(208, 214, 134, 0.4)' },  // Central plains
  ]
  patches.forEach((p) => {
    const g = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, p.r)
    g.addColorStop(0, p.color)
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 1024, 1024)
  })

  // Subtle river / drainage lines
  ctx.strokeStyle = 'rgba(116, 168, 198, 0.42)'
  ctx.lineWidth = 2.2
  const rivers = [
    [[510, 560], [540, 440], [580, 310], [640, 190]], // Sabarmati
    [[530, 570], [620, 510], [710, 430], [820, 360]], // Mahi
    [[560, 660], [650, 620], [750, 580], [830, 560]], // Narmada
    [[580, 770], [660, 750], [740, 730]],             // Tapi
    [[470, 630], [390, 570], [310, 560]],             // Saurashtra stream
  ]
  rivers.forEach((pts) => {
    ctx.beginPath()
    pts.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()
  })

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.ClampToEdgeWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  return texture
}

function BadgeIcon({ id }) {
  switch (id) {
    case 'air':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      )
    case 'road':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19 8 5" />
          <path d="M20 19 16 5" />
          <path d="M12 6v2" />
          <path d="M12 11v2" />
          <path d="M12 16v3" />
        </svg>
      )
    case 'rail':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="3" width="12" height="14" rx="3" />
          <path d="M6 11h12" />
          <path d="M9 14h.01" />
          <path d="M15 14h.01" />
          <path d="M8 17l-2 4" />
          <path d="M16 17l2 4" />
        </svg>
      )
    case 'sea':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v14" />
          <path d="M5 13H3a9 9 0 0 0 18 0h-2" />
          <path d="M9 9h6" />
        </svg>
      )
    default:
      return null
  }
}

function MovingVehicleIcon({ id }) {
  switch (id) {
    case 'air':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
        </svg>
      )
    case 'road':
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
        </svg>
      )
    case 'rail':
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-4-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-6H6V6h5v5zm5.5 6c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6h-5V6h5v5z" />
        </svg>
      )
    case 'sea':
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d="M20 21c-1.39 0-2.78-.47-4-1.32-2.44 1.71-5.56 1.71-8 0C6.78 20.53 5.39 21 4 21H2v2h2c1.38 0 2.74-.35 4-.99 2.52 1.29 5.48 1.29 8 0 1.26.65 2.62.99 4 .99h2v-2h-2zM3.95 19H4c1.6 0 3.02-.88 4-2 .98 1.12 2.4 2 4 2s3.02-.88 4-2c.98 1.12 2.4 2 4 2h.05l1.89-6.68c.08-.26.06-.54-.06-.78s-.34-.42-.6-.5L20 10.62V6c0-1.1-.9-2-2-2h-3V1H9v3H6c-1.1 0-2 .9-2 2v4.62l-1.29.42c-.26.08-.48.26-.6.5s-.15.52-.06.78L3.95 19zM6 6h12v3.97L12 8 6 9.97V6z" />
        </svg>
      )
    default:
      return null
  }
}

/**
 * Interactive 3D Gujarat Connectivity Section placed directly below AmenitiesSection.
 */
export function ConnectivitySection() {
  const mountRef = useRef(null)
  const badgeRefs = useRef({})
  const vehicleRefs = useRef({})
  const cityRefs = useRef({})
  const gujaratLabelRef = useRef(null)
  const activeRouteIdRef = useRef(null)

  const [activeRouteId, setActiveRouteId] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const activeRoute =
    CONNECTIVITY_ROUTES.find((r) => r.id === activeRouteId) || null

  const setRouteSelection = useCallback((id) => {
    activeRouteIdRef.current = id
    setActiveRouteId(id)
  }, [])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return undefined

    const width = container.clientWidth || 720
    const height = container.clientHeight || 540

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(0.2, 13.8, 9.6)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xd8dee9, 1.15)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.3)
    keyLight.position.set(8, 18, 10)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 1024
    keyLight.shadow.mapSize.height = 1024
    keyLight.shadow.camera.left = -12
    keyLight.shadow.camera.right = 12
    keyLight.shadow.camera.top = 12
    keyLight.shadow.camera.bottom = -12
    keyLight.shadow.bias = -0.0006
    scene.add(keyLight)

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ opacity: 0.1 })
    )
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -0.01
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    const mapGroup = new THREE.Group()
    mapGroup.scale.setScalar(0.76)
    scene.add(mapGroup)

    // 1. Extruded 3D Gujarat Map with Topographic Texture
    const gujaratShape = createPolygonShape(GUJARAT_POLYGON_UV)
    const gujaratGeom = new THREE.ExtrudeGeometry(gujaratShape, {
      depth: 0.45,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
    })

    // Normalize UVs across Gujarat bounding box so the procedural terrain maps cleanly
    gujaratGeom.computeBoundingBox()
    const bbox = gujaratGeom.boundingBox
    const sizeX = bbox.max.x - bbox.min.x || 1
    const sizeY = bbox.max.y - bbox.min.y || 1
    const posAttr = gujaratGeom.attributes.position
    const uvAttr = gujaratGeom.attributes.uv
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i)
      const py = posAttr.getY(i)
      uvAttr.setXY(i, (px - bbox.min.x) / sizeX, (py - bbox.min.y) / sizeY)
    }
    uvAttr.needsUpdate = true

    const topoTexture = createGujaratTopographyTexture()
    const gujaratMat = new THREE.MeshStandardMaterial({
      map: topoTexture,
      roughness: 0.72,
      metalness: 0.04,
    })
    const gujaratMesh = new THREE.Mesh(gujaratGeom, gujaratMat)
    gujaratMesh.rotation.x = -Math.PI / 2
    gujaratMesh.castShadow = true
    gujaratMesh.receiveShadow = true
    mapGroup.add(gujaratMesh)

    // 2. Gulf of Kutch & Gulf of Khambhat Blue Water Inlets
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#9bcbe8',
      roughness: 0.3,
      metalness: 0.08,
    })
    ;[GULF_KUTCH_UV, GULF_KHAMBHAT_UV].forEach((waterUV) => {
      const wGeom = new THREE.ExtrudeGeometry(createPolygonShape(waterUV), {
        depth: 0.24,
        bevelEnabled: false,
      })
      const wMesh = new THREE.Mesh(wGeom, waterMat)
      wMesh.rotation.x = -Math.PI / 2
      wMesh.position.y = 0.02
      wMesh.receiveShadow = true
      mapGroup.add(wMesh)
    })

    // 3. Build the 4 Exact Connectivity Curves from Dholera
    const routeDataMap = {}

    CONNECTIVITY_ROUTES.forEach((route) => {
      const worldPts = route.pointsUV.map((uv, i) =>
        uvToWorldVec(uv, route.elevations[i])
      )
      const curve = new THREE.CatmullRomCurve3(worldPts)
      const materials = []

      if (route.id === 'air') {
        // Dotted 3D arc to top Airport badge
        const dotCount = 26
        const dotGeom = new THREE.SphereGeometry(0.055, 8, 8)
        const dotMat = new THREE.MeshBasicMaterial({
          color: route.color,
          transparent: true,
          opacity: 0.9,
        })
        materials.push(dotMat)
        for (let i = 0; i <= dotCount; i++) {
          const dot = new THREE.Mesh(dotGeom, dotMat)
          dot.position.copy(curve.getPointAt(i / dotCount))
          mapGroup.add(dot)
        }
      } else {
        // Sea route is visibly thicker dark bronze-gold; Road & Rail are sleek tan-gold
        const radius = route.id === 'sea' ? 0.085 : 0.045
        const tubeGeom = new THREE.TubeGeometry(curve, 48, radius, 8, false)
        const tubeMat = new THREE.MeshStandardMaterial({
          color: route.color,
          roughness: 0.45,
          metalness: 0.15,
          transparent: true,
          opacity: route.id === 'sea' ? 0.96 : 0.85,
        })
        materials.push(tubeMat)
        const tubeMesh = new THREE.Mesh(tubeGeom, tubeMat)
        tubeMesh.castShadow = true
        mapGroup.add(tubeMesh)
      }

      routeDataMap[route.id] = {
        curve,
        materials,
        baseOpacities: materials.map((m) => m.opacity),
        badgeVec: uvToWorldVec(route.badgeUV, route.id === 'air' ? 0.72 : 0.6),
      }
    })

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.065
    controls.enableRotate = true
    controls.enableZoom = false
    controls.enablePan = false
    controls.minPolarAngle = 0.18
    controls.maxPolarAngle = Math.PI / 2.25
    controls.target.set(0, 0.35, 0)
    controls.update()

    const onStart = () => setIsDragging(true)
    const onEnd = () => setIsDragging(false)
    controls.addEventListener('start', onStart)
    controls.addEventListener('end', onEnd)

    const handleResize = () => {
      const nextW = container.clientWidth || 720
      const nextH = container.clientHeight || 540
      camera.aspect = nextW / nextH
      camera.updateProjectionMatrix()
      renderer.setSize(nextW, nextH)
    }
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    const cityVectors = CITIES.map((c) => ({
      ...c,
      vec: uvToWorldVec(c.uv, 0.56),
    }))
    const gujaratLabelVec = uvToWorldVec(GUJARAT_LABEL_UV, 0.56)

    const projVec = new THREE.Vector3()
    const projTangentVec = new THREE.Vector3()
    let prevTime = performance.now()
    let airProgress = 0.08
    let roadProgress = 0.25
    let railProgress = 0.35
    let seaProgress = 0.22

    const projectScreen = (localVec) => {
      const w = container.clientWidth
      const h = container.clientHeight
      projVec.copy(localVec)
      mapGroup.localToWorld(projVec)
      projVec.project(camera)
      return {
        x: (projVec.x * 0.5 + 0.5) * w,
        y: (-projVec.y * 0.5 + 0.5) * h,
        visible: projVec.z <= 1,
      }
    }

    let rafId = null
    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate)
      const dt = Math.min(0.05, (now - prevTime) / 1000)
      prevTime = now

      controls.update()
      const currentActive = activeRouteIdRef.current

      // Highlight active route & keep others subtle
      CONNECTIVITY_ROUTES.forEach((route) => {
        const entry = routeDataMap[route.id]
        if (!entry) return
        const isHighlighted = !currentActive || currentActive === route.id
        entry.materials.forEach((mat, idx) => {
          const targetOp = isHighlighted
            ? entry.baseOpacities[idx]
            : entry.baseOpacities[idx] * 0.25
          mat.opacity += (targetOp - mat.opacity) * 0.12
        })

        // Anchor the outer navy-gold circular badge
        const badgeEl = badgeRefs.current[route.id]
        if (badgeEl) {
          const s = projectScreen(entry.badgeVec)
          badgeEl.style.opacity = s.visible ? '1' : '0'
          badgeEl.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(
            1
          )}px, 0) translate(-50%, -50%)`
        }
      })

      if (!prefersReducedMotion) {
        if (currentActive === 'air') {
          airProgress += dt * 0.36
          if (airProgress > 0.96) airProgress = 0.06
        } else {
          airProgress += (0.1 - airProgress) * 0.08
        }
        roadProgress = (roadProgress + dt * (currentActive === 'road' ? 0.22 : 0.12)) % 1
        railProgress = (railProgress + dt * (currentActive === 'rail' ? 0.22 : 0.12)) % 1
        seaProgress = (seaProgress + dt * (currentActive === 'sea' ? 0.18 : 0.09)) % 1
      }

      const progressMap = {
        air: airProgress,
        road: roadProgress,
        rail: railProgress,
        sea: seaProgress,
      }

      // Animate vehicles smoothly along each 3D route
      CONNECTIVITY_ROUTES.forEach((route) => {
        const el = vehicleRefs.current[route.id]
        const entry = routeDataMap[route.id]
        if (!el || !entry) return

        const t = progressMap[route.id]
        const pt = entry.curve.getPointAt(t)
        const screenPt = projectScreen(pt)

        if (!screenPt.visible) {
          el.style.opacity = '0'
          return
        }

        let angleDeg = 0
        if (route.id === 'air') {
          const nextPt = entry.curve.getPointAt(Math.min(1, t + 0.02))
          const nextScreen = projectScreen(nextPt)
          projTangentVec.set(nextScreen.x - screenPt.x, nextScreen.y - screenPt.y, 0)
          if (projTangentVec.lengthSq() > 0.01) {
            angleDeg =
              (Math.atan2(projTangentVec.y, projTangentVec.x) * 180) / Math.PI + 90
          }
        }

        el.style.transform = `translate3d(${screenPt.x.toFixed(1)}px, ${screenPt.y.toFixed(
          1
        )}px, 0) translate(-50%, -50%) rotate(${angleDeg.toFixed(1)}deg)`
        el.style.opacity = '1'
      })

      // Project city dots & GUJARAT title
      cityVectors.forEach(({ id, vec }) => {
        const el = cityRefs.current[id]
        if (!el) return
        const s = projectScreen(vec)
        el.style.opacity = s.visible ? '1' : '0'
        el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(
          1
        )}px, 0) translate(-50%, -50%)`
      })

      if (gujaratLabelRef.current) {
        const gs = projectScreen(gujaratLabelVec)
        gujaratLabelRef.current.style.opacity = gs.visible ? '1' : '0'
        gujaratLabelRef.current.style.transform = `translate3d(${gs.x.toFixed(
          1
        )}px, ${gs.y.toFixed(1)}px, 0) translate(-50%, -50%)`
      }

      renderer.render(scene, camera)
    }

    rafId = window.requestAnimationFrame(animate)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      controls.removeEventListener('start', onStart)
      controls.removeEventListener('end', onEnd)
      controls.dispose()
      topoTexture.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <section
      id="connectivity"
      className="connectivity-section"
      aria-labelledby="connectivity-heading"
    >
      <div className="connectivity-section__container">
        {/* LEFT SIDE – Content */}
        <div className="connectivity-content">
          <p className="connectivity-content__eyebrow">Connected by design</p>
          <h2 id="connectivity-heading" className="connectivity-content__heading">
            Air. Road. Rail. Sea.
            <br />
            A city placed for movement.
          </h2>
          <p className="connectivity-content__description">
            Dholera is not dependent on one route. It is being connected as an
            ecosystem of movement.
          </p>

          <div className="connectivity-content__subblock">
            <h3 className="connectivity-content__subheading">
              Port connectivity
            </h3>
            <p className="connectivity-content__subdescription">
              Sea links through regional ports extend Dholera&apos;s multimodal
              network, supporting the movement of goods to wider markets.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE – Interactive 3D Gujarat Connectivity Model */}
        <div className="connectivity-stage">
          <div
            ref={mountRef}
            className={`connectivity-canvas ${isDragging ? 'is-dragging' : ''}`}
            aria-label="Interactive 3D Gujarat Dholera Connectivity Map"
          />

          {/* City Markers & Gujarat Title */}
          <div className="connectivity-overlays" aria-hidden="true">
            <div ref={gujaratLabelRef} className="connectivity-gujarat-title">
              GUJARAT
            </div>

            {CITIES.map((city) => (
              <div
                key={city.id}
                ref={(el) => {
                  cityRefs.current[city.id] = el
                }}
                className={`connectivity-city connectivity-city--${city.labelPos}${
                  city.isHub ? ' is-hub' : ''
                }`}
              >
                <span className="connectivity-city__dot" />
                <span className="connectivity-city__label">{city.label}</span>
              </div>
            ))}
          </div>

          {/* Moving Vehicles Along Routes */}
          <div className="connectivity-vehicles" aria-hidden="true">
            {CONNECTIVITY_ROUTES.map((route) => (
              <div
                key={route.id}
                ref={(el) => {
                  vehicleRefs.current[route.id] = el
                }}
                className={`connectivity-moving-vehicle connectivity-moving-vehicle--${route.id}${
                  activeRouteId === route.id ? ' is-active' : ''
                }`}
              >
                <MovingVehicleIcon id={route.id} />
              </div>
            ))}
          </div>

          {/* 4 Interactive Navy & Gold Circular Endpoint Badges */}
          <div className="connectivity-badges">
            {CONNECTIVITY_ROUTES.map((route) => {
              const isActive = activeRouteId === route.id
              return (
                <button
                  key={route.id}
                  type="button"
                  ref={(el) => {
                    badgeRefs.current[route.id] = el
                  }}
                  className={`connectivity-badge${isActive ? ' is-active' : ''}`}
                  aria-label={`${route.mode} connectivity: ${route.title}`}
                  onMouseEnter={() => setRouteSelection(route.id)}
                  onMouseLeave={() => setRouteSelection(null)}
                  onFocus={() => setRouteSelection(route.id)}
                  onBlur={() => setRouteSelection(null)}
                  onClick={() =>
                    setRouteSelection(isActive ? null : route.id)
                  }
                >
                  <BadgeIcon id={route.id} />
                </button>
              )
            })}
          </div>

          {/* Active Route Callout Pill */}
          <div
            className={`connectivity-route-pill ${activeRoute ? 'is-visible' : ''}`}
            role="status"
            aria-live="polite"
          >
            {activeRoute && (
              <>
                <span
                  className="connectivity-route-pill__dot"
                  style={{ backgroundColor: activeRoute.color }}
                />
                <span className="connectivity-route-pill__mode">
                  {activeRoute.mode}
                </span>
                <span className="connectivity-route-pill__title">
                  {activeRoute.title}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ConnectivitySection
