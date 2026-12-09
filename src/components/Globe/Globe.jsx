import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import './Globe.css'

// Accurate geographic coordinates for Gujarat, India
const GUJARAT_COORDS = { lat: 22.2587, lon: 71.1924 }

/**
 * Converts geographic (lat, lon) in degrees to Three.js SphereGeometry coordinates.
 */
function latLonToVector3(lat, lon, radius = 1) {
  const u = (lon + 180) / 360
  const phi = u * Math.PI * 2
  const theta = ((90 - lat) * Math.PI) / 180

  const x = -radius * Math.cos(phi) * Math.sin(theta)
  const y = radius * Math.cos(theta)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  return new THREE.Vector3(x, y, z)
}

/**
 * Interactive, realistic 3D Earth globe centered on Gujarat, India.
 * Users can drag to rotate freely in 360 degrees.
 */
export function Globe() {
  const mountRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return undefined

    const width = container.clientWidth || 500
    const height = container.clientHeight || 500

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100)

    // Position camera directly facing Gujarat, India on initial load
    const gujaratNormal = latLonToVector3(
      GUJARAT_COORDS.lat,
      GUJARAT_COORDS.lon,
      1
    ).normalize()
    camera.position.copy(gujaratNormal.clone().multiplyScalar(3.55))

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    container.appendChild(renderer.domElement)

    // Realistic sunlight + subtle sky ambient lighting
    const ambientLight = new THREE.AmbientLight(0xdce8f8, 1.15)
    scene.add(ambientLight)

    const sunLight = new THREE.DirectionalLight(0xfff6e8, 2.1)
    sunLight.position.set(5, 3, 4)
    scene.add(sunLight)

    const fillLight = new THREE.DirectionalLight(0x6b93c9, 0.55)
    fillLight.position.set(-5, -2, -4)
    scene.add(fillLight)

    // Load realistic NASA Blue Marble, topography bump, and ocean specular textures
    const textureLoader = new THREE.TextureLoader()
    const dayTexture = textureLoader.load('/textures/earth-day.jpg')
    dayTexture.colorSpace = THREE.SRGBColorSpace
    dayTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

    const bumpTexture = textureLoader.load('/textures/earth-bump.png')
    const waterTexture = textureLoader.load('/textures/earth-water.png')

    const globeGeometry = new THREE.SphereGeometry(1, 64, 64)
    const globeMaterial = new THREE.MeshPhongMaterial({
      map: dayTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.035,
      specularMap: waterTexture,
      specular: new THREE.Color(0x3a6289),
      shininess: 18,
    })
    const globeMesh = new THREE.Mesh(globeGeometry, globeMaterial)
    scene.add(globeMesh)

    // Subtle atmospheric Fresnel limb glow
    const atmoGeometry = new THREE.SphereGeometry(1.045, 64, 64)
    const atmoMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(0.32, 0.62, 0.96, 1.0) * intensity * 0.72;
        }
      `,
    })
    const atmoMesh = new THREE.Mesh(atmoGeometry, atmoMaterial)
    scene.add(atmoMesh)

    // Single accurate location marker on Gujarat, India
    const gujaratPinPos = latLonToVector3(
      GUJARAT_COORDS.lat,
      GUJARAT_COORDS.lon,
      1.012
    )
    const pinNormal = gujaratPinPos.clone().normalize()

    const pinHolder = new THREE.Group()
    pinHolder.position.copy(gujaratPinPos)
    pinHolder.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      pinNormal
    )

    // Pulsing outer aura ring
    const pulseGeo = new THREE.RingGeometry(0.036, 0.052, 32)
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xf5c451,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    })
    const pulseRing = new THREE.Mesh(pulseGeo, pulseMat)
    pinHolder.add(pulseRing)

    // Crisp white border ring
    const ringGeo = new THREE.RingGeometry(0.025, 0.036, 32)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
    })
    pinHolder.add(new THREE.Mesh(ringGeo, ringMat))

    // Deep navy core disc
    const discGeo = new THREE.CircleGeometry(0.025, 32)
    const discMat = new THREE.MeshBasicMaterial({
      color: 0x0b1c36,
      side: THREE.DoubleSide,
    })
    const disc = new THREE.Mesh(discGeo, discMat)
    disc.position.z = 0.001
    pinHolder.add(disc)

    // Gold center beacon dot
    const dotGeo = new THREE.CircleGeometry(0.012, 24)
    const dotMat = new THREE.MeshBasicMaterial({
      color: 0xf5c451,
      side: THREE.DoubleSide,
    })
    const dot = new THREE.Mesh(dotGeo, dotMat)
    dot.position.z = 0.002
    pinHolder.add(dot)

    scene.add(pinHolder)

    // OrbitControls for smooth user drag rotation + gentle idle Earth spin
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.rotateSpeed = 0.65
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.35

    const handleControlStart = () => {
      controls.autoRotate = false
    }
    controls.addEventListener('start', handleControlStart)

    let rafId = null
    const projVec = new THREE.Vector3()
    const camDir = new THREE.Vector3()
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      // Smooth pulse on Gujarat marker
      const pulseScale = 1 + 0.28 * Math.sin(elapsed * 2.6)
      pulseRing.scale.set(pulseScale, pulseScale, 1)
      pulseMat.opacity = 0.72 - 0.35 * ((pulseScale - 1) / 0.28)

      controls.update()
      renderer.render(scene, camera)

      // Project Gujarat 3D pin position to 2D pill label
      const labelEl = labelRef.current
      if (labelEl) {
        const w = container.clientWidth
        const h = container.clientHeight
        camDir.copy(camera.position).normalize()
        const facingDot = gujaratPinPos.clone().normalize().dot(camDir)

        if (facingDot > 0.14) {
          projVec.copy(gujaratPinPos).project(camera)
          const sx = (projVec.x * 0.5 + 0.5) * w
          const sy = (-projVec.y * 0.5 + 0.5) * h
          labelEl.style.opacity = '1'
          labelEl.style.transform = `translate3d(${sx}px, ${sy + 18}px, 0) translate(-50%, 0)`
        } else {
          labelEl.style.opacity = '0'
        }
      }
    }

    animate()

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      controls.removeEventListener('start', handleControlStart)
      controls.dispose()
      globeGeometry.dispose()
      globeMaterial.dispose()
      dayTexture.dispose()
      bumpTexture.dispose()
      waterTexture.dispose()
      atmoGeometry.dispose()
      atmoMaterial.dispose()
      pulseGeo.dispose()
      pulseMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      discGeo.dispose()
      discMat.dispose()
      dotGeo.dispose()
      dotMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="amenities-globe">
      <div
        ref={mountRef}
        className="amenities-globe__canvas"
        role="img"
        aria-label="Interactive 3D Earth globe pinpointing Gujarat, India"
      />
      <div ref={labelRef} className="amenities-globe__pill" aria-hidden="true">
        GUJARAT, INDIA
      </div>
    </div>
  )
}

export default Globe
