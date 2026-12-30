'use client'

import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import Link from 'next/link'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import {
  SRI_LANKA_BOUNDS,
  SRI_LANKA_COASTLINE,
  SRI_LANKA_PLACES,
  TIME_THEMES,
  getTimeThemeId,
} from '../data/sriLankaPlaces'

// Clean, well-proportioned North-up scale that fits comfortably inside min-h-svh
const WORLD_SCALE_X = 2.65
const WORLD_SCALE_Z = 2.65

// Top 15 iconic landmarks shown by default for a clean, readable tourist map
const DEFAULT_VISIBLE_IDS = new Set([
  'sigiriya',
  'polonnaruwa',
  'anuradhapura',
  'kandy',
  'nuwara-eliya',
  'ella',
  'galle',
  'yala',
  'mirissa',
  'trincomalee',
  'jaffna',
  'colombo',
  'arugam-bay',
  'bentota',
  'dambulla',
])

// Minor pixel nudges only for close neighbors so circular badges never overlap
const LABEL_OFFSETS = {
  dambulla: { dx: -22, dy: 14 },
  sigiriya: { dx: 12, dy: -12 },
  'nuwara-eliya': { dx: -14, dy: -6 },
  ella: { dx: 18, dy: 10 },
  galle: { dx: -16, dy: 2 },
  mirissa: { dx: 14, dy: 10 },
}

const ROUTE_CONNECTIONS = [
  ['colombo', 'kandy'],
  ['kandy', 'nuwara-eliya'],
  ['nuwara-eliya', 'ella'],
  ['ella', 'yala'],
  ['yala', 'mirissa'],
  ['mirissa', 'galle'],
  ['galle', 'bentota'],
  ['bentota', 'colombo'],
  ['kandy', 'dambulla'],
  ['dambulla', 'sigiriya'],
  ['sigiriya', 'polonnaruwa'],
  ['sigiriya', 'trincomalee'],
  ['sigiriya', 'anuradhapura'],
  ['anuradhapura', 'jaffna'],
]

const imgSrc = (img) => (typeof img === 'string' ? img : img?.src || '')

function latLngToXZ(lat, lng) {
  const x = (lng - SRI_LANKA_BOUNDS.centerLng) * WORLD_SCALE_X
  const z = -(lat - SRI_LANKA_BOUNDS.centerLat) * WORLD_SCALE_Z
  return { x, z }
}

function buildCoastPolygonXZ(points, scaleFactor = 1, segments = 260) {
  const vec2s = points.map(([lat, lng]) => {
    const { x, z } = latLngToXZ(lat, lng)
    return new THREE.Vector2(x * scaleFactor, z * scaleFactor)
  })
  const spline = new THREE.SplineCurve([...vec2s, vec2s[0]])
  const sampled = spline.getPoints(segments)
  return sampled.slice(0, -1).map((p) => ({ x: p.x, z: p.y }))
}

function buildShapeFromXZ(polyXZ) {
  const shape = new THREE.Shape()
  shape.moveTo(polyXZ[0].x, -polyXZ[0].z)
  for (let i = 1; i < polyXZ.length; i++) {
    shape.lineTo(polyXZ[i].x, -polyXZ[i].z)
  }
  shape.closePath()
  return shape
}

// Create subtle regional South Asia / Indian Ocean atlas backdrop on an offscreen canvas
function createRegionalBackdropTexture() {
  const W = 2048
  const H = 1440
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  const planeW = 48
  const planeH = 34
  const toCanvas = (x, z) => [((x + planeW / 2) / planeW) * W, ((z + planeH / 2) / planeH) * H]

  // Project lat/lng gracefully scaled behind Sri Lanka so neighboring landmasses frame it naturally
  const regionalToXZ = (lat, lng) => ({
    x: (lng - SRI_LANKA_BOUNDS.centerLng) * 1.15 - 1.2,
    z: -(lat - SRI_LANKA_BOUNDS.centerLat) * 1.15 - 1.1,
  })

  const drawPoly = (coords, fillStyle, strokeStyle, lineWidth = 2.2) => {
    ctx.beginPath()
    coords.forEach(([lat, lng], i) => {
      const { x, z } = regionalToXZ(lat, lng)
      const [cx, cy] = toCanvas(x, z)
      if (i === 0) ctx.moveTo(cx, cy)
      else ctx.lineTo(cx, cy)
    })
    ctx.closePath()
    if (fillStyle) {
      ctx.fillStyle = fillStyle
      ctx.fill()
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle
      ctx.lineWidth = lineWidth
      ctx.stroke()
    }
  }

  ctx.clearRect(0, 0, W, H)

  // Subtle lat/lng graticule grid
  ctx.strokeStyle = 'rgba(220, 240, 255, 0.14)'
  ctx.lineWidth = 1.2
  for (let gx = -22; gx <= 22; gx += 3.2) {
    const [cx] = toCanvas(gx, 0)
    ctx.beginPath()
    ctx.moveTo(cx, 0)
    ctx.lineTo(cx, H)
    ctx.stroke()
  }
  for (let gz = -16; gz <= 16; gz += 3.2) {
    const [, cy] = toCanvas(0, gz)
    ctx.beginPath()
    ctx.moveTo(0, cy)
    ctx.lineTo(W, cy)
    ctx.stroke()
  }

  // Stylized Southern India Peninsula (muted, understated behind Sri Lanka)
  const INDIA_SOUTH = [
    [22.5, 69.0],
    [20.8, 72.6],
    [19.0, 72.8],
    [15.4, 73.8],
    [12.9, 74.8],
    [10.0, 76.2],
    [8.08, 77.55],
    [8.8, 78.15],
    [9.28, 79.3],
    [10.3, 79.85],
    [11.9, 79.85],
    [13.08, 80.28],
    [15.8, 80.9],
    [16.9, 82.2],
    [17.7, 83.3],
    [19.8, 85.8],
    [22.0, 88.4],
    [22.8, 89.2],
    [24.5, 89.5],
    [24.5, 68.5],
  ]
  drawPoly(INDIA_SOUTH, 'rgba(186, 230, 253, 0.14)', 'rgba(224, 242, 254, 0.36)', 2.4)

  // Stylized Maldives Atoll Chain (southwest)
  const maldivesAtolls = [
    [6.9, 72.9], [6.2, 73.0], [5.4, 73.0], [4.7, 73.4], [4.1, 73.5],
    [3.5, 72.9], [2.9, 73.0], [2.0, 73.5], [1.1, 73.4], [0.5, 73.2],
    [-0.6, 73.1],
  ]
  maldivesAtolls.forEach(([lat, lng], i) => {
    const { x, z } = regionalToXZ(lat, lng)
    const [cx, cy] = toCanvas(x, z)
    ctx.beginPath()
    ctx.ellipse(cx, cy, i % 2 === 0 ? 11 : 7, i % 2 === 0 ? 16 : 11, 0.15, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(186, 230, 253, 0.22)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.4)'
    ctx.lineWidth = 1.6
    ctx.stroke()
  })

  // Andaman & Nicobar Islands hint (east across Bay of Bengal)
  const andamanChain = [
    [13.4, 92.9], [12.5, 92.8], [11.6, 92.7], [10.6, 92.5], [9.2, 92.8], [7.9, 93.4], [7.0, 93.8],
  ]
  andamanChain.forEach(([lat, lng]) => {
    const { x, z } = regionalToXZ(lat, lng)
    const [cx, cy] = toCanvas(x, z)
    ctx.beginPath()
    ctx.ellipse(cx, cy, 8, 22, -0.1, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(186, 230, 253, 0.16)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.34)'
    ctx.lineWidth = 1.4
    ctx.stroke()
  })

  // Subtle Myanmar / Malay Peninsula edge (far east)
  const EAST_COAST = [
    [22.5, 91.5], [20.5, 92.7], [17.5, 94.5], [16.0, 96.2], [14.0, 98.1],
    [10.0, 98.6], [6.5, 100.2], [2.5, 101.8], [2.5, 105.0], [22.5, 105.0],
  ]
  drawPoly(EAST_COAST, 'rgba(186, 230, 253, 0.1)', 'rgba(224, 242, 254, 0.25)', 1.8)

  // Soft faint distance arc around Sri Lanka
  const [slX, slY] = toCanvas(0, 0)
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.16)'
  ctx.lineWidth = 1.5
  ctx.setLineDash([8, 10])
  ctx.beginPath()
  ctx.arc(slX, slY, 340, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  // Faint, tasteful atlas labels
  const drawLabel = (text, lat, lng, size = 26, alpha = 0.28) => {
    const { x, z } = regionalToXZ(lat, lng)
    const [cx, cy] = toCanvas(x, z)
    ctx.save()
    ctx.font = `600 ${size}px ui-sans-serif, system-ui, -apple-system, sans-serif`
    ctx.fillStyle = `rgba(240, 249, 255, ${alpha})`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, cx, cy)
    ctx.restore()
  }

  drawLabel('I N D I A', 13.8, 77.6, 38, 0.3)
  drawLabel('B A Y   O F   B E N G A L', 12.2, 86.2, 24, 0.24)
  drawLabel('A R A B I A N   S E A', 10.6, 70.8, 24, 0.24)
  drawLabel('M A L D I V E S', 3.4, 71.0, 20, 0.26)
  drawLabel('I N D I A N   O C E A N', 1.6, 82.8, 28, 0.22)
  drawLabel('ANDAMAN ISLANDS', 11.4, 93.0, 16, 0.2)

  // Soft radial fade mask so edges blend seamlessly into the ocean
  ctx.globalCompositeOperation = 'destination-in'
  const mask = ctx.createRadialGradient(W / 2, H / 2, W * 0.14, W / 2, H / 2, W * 0.5)
  mask.addColorStop(0, 'rgba(0,0,0,1)')
  mask.addColorStop(0.7, 'rgba(0,0,0,0.85)')
  mask.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = mask
  ctx.fillRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'source-over'

  const tex = new THREE.CanvasTexture(canvas)
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

export default function SriLanka3DMap() {
  const containerRef = useRef(null)
  const activeThemeIdRef = useRef(getTimeThemeId())
  const selectedPlaceRef = useRef(null)
  const hoveredPlaceRef = useRef(null)
  const markerDomRefs = useRef(new Map())
  const markerDownPosRef = useRef({ x: 0, y: 0 })

  const [autoThemeId, setAutoThemeId] = useState(() => getTimeThemeId())
  const [manualThemeId, setManualThemeId] = useState(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [showAllPlaces, setShowAllPlaces] = useState(false)
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [activeCard, setActiveCard] = useState(null) // { place, locked }
  const [detailPlace, setDetailPlace] = useState(null)

  const activeThemeId = manualThemeId || autoThemeId
  const activeTheme = TIME_THEMES[activeThemeId]
  const isNightLike = activeThemeId === 'night' || activeThemeId === 'evening'

  const visiblePlaces = useMemo(() => {
    if (showAllPlaces) return SRI_LANKA_PLACES
    return SRI_LANKA_PLACES.filter((p) => DEFAULT_VISIBLE_IDS.has(p.id))
  }, [showAllPlaces])

  useEffect(() => {
    activeThemeIdRef.current = activeThemeId
  }, [activeThemeId])

  useEffect(() => {
    const updateClock = () => {
      setAutoThemeId(getTimeThemeId(new Date().getHours()))
    }
    updateClock()
    const timer = window.setInterval(updateClock, 60000)
    return () => window.clearInterval(timer)
  }, [])

  const closeCard = useCallback(() => {
    selectedPlaceRef.current = null
    setSelectedId(null)
    setActiveCard(null)
    setDetailPlace(null)
  }, [])

  const handleMarkerEnter = useCallback((place) => {
    hoveredPlaceRef.current = place.id
    setHoveredId(place.id)
    if (!selectedPlaceRef.current) {
      setActiveCard({ place, locked: false })
    }
  }, [])

  const handleMarkerLeave = useCallback(() => {
    hoveredPlaceRef.current = null
    setHoveredId(null)
    if (!selectedPlaceRef.current) {
      setActiveCard(null)
    }
  }, [])

  const handleMarkerPointerDown = useCallback((event) => {
    markerDownPosRef.current = { x: event.clientX, y: event.clientY }
  }, [])

  const handleMarkerClick = useCallback((place, event) => {
    event.stopPropagation()
    const dx = event.clientX - markerDownPosRef.current.x
    const dy = event.clientY - markerDownPosRef.current.y
    if (Math.hypot(dx, dy) > 6) return
    selectedPlaceRef.current = place.id
    setSelectedId(place.id)
    setActiveCard({ place, locked: true })
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let width = container.clientWidth || window.innerWidth
    let height = container.clientHeight || window.innerHeight

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.06
    container.appendChild(renderer.domElement)

    const initialTheme = TIME_THEMES[activeThemeIdRef.current]
    const scene = new THREE.Scene()
    const fog = new THREE.FogExp2(new THREE.Color(initialTheme.fogColor), initialTheme.fogDensity * 0.45)
    scene.fog = fog

    // Clean, upright North-up viewing angle positioned squarely in the RIGHT half on desktop
    const isMobile = width < 768
    const getTargetX = (w) => {
      if (w < 1024) return 0
      if (w < 1100) return -3.2
      return -4.15
    }
    const desktopTargetX = getTargetX(width)

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 220)
    camera.position.set(desktopTargetX, isMobile ? 22.8 : 19.8, isMobile ? 4.4 : 4.2)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableRotate = true
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enablePan = false
    controls.enableZoom = true
    controls.minDistance = 8.5
    controls.maxDistance = 30
    // Full 360° horizontal orbit + comfortable vertical tilt (top-down to low horizon)
    controls.minPolarAngle = 0.08
    controls.maxPolarAngle = Math.PI / 2.08
    controls.minAzimuthAngle = -Infinity
    controls.maxAzimuthAngle = Infinity
    controls.target.set(desktopTargetX, 0.12, 0.08)
    controls.update()

    const onControlStart = () => {
      renderer.domElement.style.cursor = 'grabbing'
    }
    const onControlEnd = () => {
      renderer.domElement.style.cursor = 'grab'
    }
    controls.addEventListener('start', onControlStart)
    controls.addEventListener('end', onControlEnd)

    // --- Dynamic Sky Dome Shader (fills entire viewport seamlessly) ---
    const skyUniforms = {
      uTop: { value: new THREE.Color(initialTheme.skyTop) },
      uMid: { value: new THREE.Color(initialTheme.skyMid) },
      uBottom: { value: new THREE.Color(initialTheme.skyBottom) },
      uSunDir: { value: new THREE.Vector3(...initialTheme.sunPos).normalize() },
      uSunColor: { value: new THREE.Color(initialTheme.sunGlowColor) },
      uSunGlow: { value: initialTheme.sunGlowOpacity },
    }

    const skyGeo = new THREE.SphereGeometry(95, 32, 24)
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: skyUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBottom;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uSunGlow;
        varying vec3 vWorldPos;
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 col = mix(uBottom, uMid, smoothstep(0.0, 0.55, h));
          col = mix(col, uTop, smoothstep(0.45, 1.0, h));
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 10.0) * 0.35 * uSunGlow;
          col += uSunColor * halo;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
    scene.add(new THREE.Mesh(skyGeo, skyMat))

    // --- Subtle Night Starfield / Ambient Ocean Sparkles ---
    const starCount = 450
    const starPositions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 44
      starPositions[i * 3 + 1] = -0.02
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 32
    }
    const starsGeo = new THREE.BufferGeometry()
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const starsMat = new THREE.PointsMaterial({
      color: '#dbeafe',
      size: 0.09,
      transparent: true,
      opacity: initialTheme.starsOpacity * 0.45,
      depthWrite: false,
      fog: false,
    })
    const starsPoints = new THREE.Points(starsGeo, starsMat)
    scene.add(starsPoints)

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(initialTheme.ambientColor, initialTheme.ambientIntensity * 1.1)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight(
      initialTheme.hemiSky,
      initialTheme.hemiGround,
      initialTheme.hemiIntensity
    )
    scene.add(hemiLight)

    const sunLight = new THREE.DirectionalLight(initialTheme.sunColor, initialTheme.sunIntensity * 0.95)
    sunLight.position.set(...initialTheme.sunPos)
    sunLight.castShadow = true
    sunLight.shadow.mapSize.set(2048, 2048)
    sunLight.shadow.camera.near = 2
    sunLight.shadow.camera.far = 48
    const sBound = 9
    sunLight.shadow.camera.left = -sBound
    sunLight.shadow.camera.right = sBound
    sunLight.shadow.camera.top = sBound
    sunLight.shadow.camera.bottom = -sBound
    sunLight.shadow.bias = -0.0005
    scene.add(sunLight)

    const rimLight = new THREE.DirectionalLight(initialTheme.rimColor, initialTheme.rimIntensity * 0.65)
    rimLight.position.set(-10, 8, -10)
    scene.add(rimLight)

    // --- Smooth Ocean Surface ---
    const oceanGeo = new THREE.PlaneGeometry(140, 140, 48, 48)
    oceanGeo.rotateX(-Math.PI / 2)
    const oceanBaseY = new Float32Array(oceanGeo.attributes.position.count)
    for (let i = 0; i < oceanGeo.attributes.position.count; i++) {
      oceanBaseY[i] = oceanGeo.attributes.position.getY(i)
    }
    const oceanMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialTheme.oceanDeep),
      roughness: 0.34,
      metalness: 0.16,
    })
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat)
    oceanMesh.position.y = -0.14
    oceanMesh.receiveShadow = true
    scene.add(oceanMesh)

    // --- Subtle Regional World Map Backdrop (India, Maldives, Bay of Bengal, Indian Ocean) ---
    const regionalTexture = createRegionalBackdropTexture()
    const regionalGeo = new THREE.PlaneGeometry(48, 34)
    regionalGeo.rotateX(-Math.PI / 2)
    const regionalMat = new THREE.MeshBasicMaterial({
      map: regionalTexture,
      color: new THREE.Color('#d6f0ff'),
      transparent: true,
      opacity: initialTheme.id === 'night' ? 0.5 : 0.42,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const regionalMesh = new THREE.Mesh(regionalGeo, regionalMat)
    regionalMesh.position.set(0, -0.095, 0)
    scene.add(regionalMesh)

    // --- Clean Coastline Shape + Shallow Turquoise Shelf ---
    const coastPoly = buildCoastPolygonXZ(SRI_LANKA_COASTLINE, 1.0, 260)
    const shelfPoly = buildCoastPolygonXZ(SRI_LANKA_COASTLINE, 1.055, 220)
    const outerPoly = buildCoastPolygonXZ(SRI_LANKA_COASTLINE, 1.12, 180)

    const shelfGeo = new THREE.ShapeGeometry(buildShapeFromXZ(shelfPoly), 8)
    shelfGeo.rotateX(-Math.PI / 2)
    const shelfMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialTheme.oceanShallow),
      transparent: true,
      opacity: 0.58,
      roughness: 0.35,
      metalness: 0.08,
      side: THREE.DoubleSide,
    })
    const shelfMesh = new THREE.Mesh(shelfGeo, shelfMat)
    shelfMesh.position.y = -0.04
    shelfMesh.receiveShadow = true
    scene.add(shelfMesh)

    const outerFoamGeo = new THREE.ShapeGeometry(buildShapeFromXZ(outerPoly), 8)
    outerFoamGeo.rotateX(-Math.PI / 2)
    const outerFoamMat = new THREE.MeshBasicMaterial({
      color: '#bae6fd',
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const outerFoamMesh = new THREE.Mesh(outerFoamGeo, outerFoamMat)
    outerFoamMesh.position.y = -0.06
    scene.add(outerFoamMesh)

    // --- Flat, Crisp Extruded Sri Lanka Map Slab (No Exaggerated Mountain Hump!) ---
    const islandShape = buildShapeFromXZ(coastPoly)
    const islandGeo = new THREE.ExtrudeGeometry(islandShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.045,
      bevelSegments: 3,
      curveSegments: 24,
    })
    islandGeo.rotateX(-Math.PI / 2)

    const islandMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialTheme.landMid),
      roughness: 0.72,
      metalness: 0.04,
      side: THREE.DoubleSide,
    })
    const islandMesh = new THREE.Mesh(islandGeo, islandMat)
    islandMesh.position.y = -0.05
    islandMesh.castShadow = true
    islandMesh.receiveShadow = true
    scene.add(islandMesh)

    // Surface top Y of the flat extruded slab (depth 0.28 + bevelThickness 0.04 - position.y 0.05)
    const SURFACE_Y = 0.27

    // Subtle soft coastal border line for an illustrated tourist map look
    const coastLinePts = coastPoly.map((p) => new THREE.Vector3(p.x, SURFACE_Y + 0.015, p.z))
    coastLinePts.push(coastLinePts[0].clone())
    const coastLineGeo = new THREE.BufferGeometry().setFromPoints(coastLinePts)
    const coastLineMat = new THREE.LineBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.85,
    })
    scene.add(new THREE.Line(coastLineGeo, coastLineMat))

    // Delicate inner coastal tint ring
    const innerCoastPoly = buildCoastPolygonXZ(SRI_LANKA_COASTLINE, 0.96, 200)
    const innerLinePts = innerCoastPoly.map((p) => new THREE.Vector3(p.x, SURFACE_Y + 0.008, p.z))
    innerLinePts.push(innerLinePts[0].clone())
    const innerLineGeo = new THREE.BufferGeometry().setFromPoints(innerLinePts)
    const innerLineMat = new THREE.LineBasicMaterial({
      color: '#fde68a',
      transparent: true,
      opacity: 0.22,
    })
    scene.add(new THREE.Line(innerLineGeo, innerLineMat))

    // --- Crisp Illustrated Scenic Route Lines Directly on the Map Surface ---
    const placeMap = new Map()
    SRI_LANKA_PLACES.forEach((p) => placeMap.set(p.id, p))

    const routeMaterials = []
    ROUTE_CONNECTIONS.forEach(([fromId, toId]) => {
      const a = placeMap.get(fromId)
      const b = placeMap.get(toId)
      if (!a || !b) return
      const pa = latLngToXZ(a.lat, a.lng)
      const pb = latLngToXZ(b.lat, b.lng)
      const start = new THREE.Vector3(pa.x, SURFACE_Y + 0.02, pa.z)
      const end = new THREE.Vector3(pb.x, SURFACE_Y + 0.02, pb.z)
      const mid = start.clone().lerp(end, 0.5)
      mid.y = SURFACE_Y + 0.03
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(18))
      const mat = new THREE.LineBasicMaterial({
        color: '#fef9c3',
        transparent: true,
        opacity: 0.48,
      })
      routeMaterials.push(mat)
      scene.add(new THREE.Line(geo, mat))
    })

    // Small crisp surface anchor dots for each location
    const anchorDotGeo = new THREE.CircleGeometry(0.045, 16)
    anchorDotGeo.rotateX(-Math.PI / 2)
    const placeAnchors = SRI_LANKA_PLACES.map((place) => {
      const { x, z } = latLngToXZ(place.lat, place.lng)
      const dotMat = new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.9,
      })
      const dot = new THREE.Mesh(anchorDotGeo, dotMat)
      dot.position.set(x, SURFACE_Y + 0.022, z)
      scene.add(dot)

      return {
        id: place.id,
        vec: new THREE.Vector3(x, SURFACE_Y + 0.05, z),
      }
    })

    // Dismiss locked card when clicking empty ocean/canvas
    let pointerDownPos = { x: 0, y: 0 }
    const onPointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY }
    }
    const onPointerUp = (e) => {
      if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) <= 5) {
        selectedPlaceRef.current = null
        setSelectedId(null)
        setActiveCard(null)
        setDetailPlace(null)
      }
    }
    renderer.domElement.style.cursor = 'grab'
    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointerup', onPointerUp)

    const handleResize = () => {
      if (!container) return
      width = container.clientWidth || window.innerWidth
      height = container.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      const nextTargetX = getTargetX(width)
      controls.target.x = nextTargetX
      camera.position.x = nextTargetX
    }
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    // --- Smooth Time-of-Day Transition & Marker Projection Loop ---
    const targetSunPos = new THREE.Vector3(...initialTheme.sunPos)
    const targetSunDir = targetSunPos.clone().normalize()
    const targetSkyTop = new THREE.Color(initialTheme.skyTop)
    const targetSkyMid = new THREE.Color(initialTheme.skyMid)
    const targetSkyBottom = new THREE.Color(initialTheme.skyBottom)
    const targetFog = new THREE.Color(initialTheme.fogColor)
    const targetOcean = new THREE.Color(initialTheme.oceanDeep)
    const targetShallow = new THREE.Color(initialTheme.oceanShallow)
    const targetSunColor = new THREE.Color(initialTheme.sunColor)
    const targetSunGlow = new THREE.Color(initialTheme.sunGlowColor)
    const targetAmbient = new THREE.Color(initialTheme.ambientColor)
    const targetHemiSky = new THREE.Color(initialTheme.hemiSky)
    const targetHemiGround = new THREE.Color(initialTheme.hemiGround)
    const targetRim = new THREE.Color(initialTheme.rimColor)
    const targetLand = new THREE.Color(initialTheme.landMid)
    const targetRegionalTint = new THREE.Color('#d6f0ff')

    const projVec = new THREE.Vector3()
    let frameId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      frameId = window.requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime
      const lerpAlpha = 1 - Math.exp(-dt * 2.2)

      const currentTheme = TIME_THEMES[activeThemeIdRef.current]

      targetSkyTop.set(currentTheme.skyTop)
      targetSkyMid.set(currentTheme.skyMid)
      targetSkyBottom.set(currentTheme.skyBottom)
      targetFog.set(currentTheme.fogColor)
      targetOcean.set(currentTheme.oceanDeep)
      targetShallow.set(currentTheme.oceanShallow)
      targetSunColor.set(currentTheme.sunColor)
      targetSunGlow.set(currentTheme.sunGlowColor)
      targetSunPos.set(...currentTheme.sunPos)
      targetSunDir.copy(targetSunPos).normalize()
      targetAmbient.set(currentTheme.ambientColor)
      targetHemiSky.set(currentTheme.hemiSky)
      targetHemiGround.set(currentTheme.hemiGround)
      targetRim.set(currentTheme.rimColor)
      targetLand.set(currentTheme.landMid)

      skyUniforms.uTop.value.lerp(targetSkyTop, lerpAlpha)
      skyUniforms.uMid.value.lerp(targetSkyMid, lerpAlpha)
      skyUniforms.uBottom.value.lerp(targetSkyBottom, lerpAlpha)
      skyUniforms.uSunColor.value.lerp(targetSunGlow, lerpAlpha)
      skyUniforms.uSunDir.value.lerp(targetSunDir, lerpAlpha).normalize()
      skyUniforms.uSunGlow.value = THREE.MathUtils.lerp(
        skyUniforms.uSunGlow.value,
        currentTheme.sunGlowOpacity,
        lerpAlpha
      )

      fog.color.lerp(targetFog, lerpAlpha)
      fog.density = THREE.MathUtils.lerp(fog.density, currentTheme.fogDensity * 0.45, lerpAlpha)
      oceanMat.color.lerp(targetOcean, lerpAlpha)
      shelfMat.color.lerp(targetShallow, lerpAlpha)
      islandMat.color.lerp(targetLand, lerpAlpha)

      sunLight.color.lerp(targetSunColor, lerpAlpha)
      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, currentTheme.sunIntensity * 0.95, lerpAlpha)
      sunLight.position.lerp(targetSunPos, lerpAlpha)

      ambientLight.color.lerp(targetAmbient, lerpAlpha)
      ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, currentTheme.ambientIntensity * 1.1, lerpAlpha)

      hemiLight.color.lerp(targetHemiSky, lerpAlpha)
      hemiLight.groundColor.lerp(targetHemiGround, lerpAlpha)
      hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, currentTheme.hemiIntensity, lerpAlpha)

      rimLight.color.lerp(targetRim, lerpAlpha)
      rimLight.intensity = THREE.MathUtils.lerp(rimLight.intensity, currentTheme.rimIntensity * 0.65, lerpAlpha)

      starsMat.opacity = THREE.MathUtils.lerp(
        starsMat.opacity,
        currentTheme.starsOpacity * (0.4 + Math.sin(elapsed * 1.2) * 0.1),
        lerpAlpha
      )

      // Smoothly adapt subtle regional world map tint & opacity to time of day
      if (currentTheme.id === 'morning') {
        targetRegionalTint.set('#d8ecf8')
        regionalMat.opacity = THREE.MathUtils.lerp(regionalMat.opacity, 0.44, lerpAlpha)
      } else if (currentTheme.id === 'afternoon') {
        targetRegionalTint.set('#e0f4ff')
        regionalMat.opacity = THREE.MathUtils.lerp(regionalMat.opacity, 0.4, lerpAlpha)
      } else if (currentTheme.id === 'evening') {
        targetRegionalTint.set('#f7cdb8')
        regionalMat.opacity = THREE.MathUtils.lerp(regionalMat.opacity, 0.44, lerpAlpha)
      } else {
        targetRegionalTint.set('#7dd3fc')
        regionalMat.opacity = THREE.MathUtils.lerp(regionalMat.opacity, 0.56, lerpAlpha)
      }
      regionalMat.color.lerp(targetRegionalTint, lerpAlpha)

      const routeOp = currentTheme.id === 'night' ? 0.62 : currentTheme.id === 'evening' ? 0.54 : 0.46
      for (const rm of routeMaterials) {
        rm.opacity = THREE.MathUtils.lerp(rm.opacity, routeOp, lerpAlpha)
      }

      const oPos = oceanGeo.attributes.position
      for (let i = 0; i < oPos.count; i++) {
        const ox = oPos.getX(i)
        const oz = oPos.getZ(i)
        oPos.setY(
          i,
          oceanBaseY[i] +
            Math.sin(ox * 0.24 + elapsed * 0.8) * 0.04 +
            Math.cos(oz * 0.28 + elapsed * 0.65) * 0.03
        )
      }
      oPos.needsUpdate = true

      outerFoamMat.opacity = 0.09 + Math.sin(elapsed * 1.0) * 0.03

      controls.update()
      renderer.render(scene, camera)

      // Project 3D coordinates directly onto crisp HTML photo markers (60fps, zero React re-renders)
      const cw = container.clientWidth
      const ch = container.clientHeight
      const isDesktop = cw >= 768
      for (const anchor of placeAnchors) {
        const el = markerDomRefs.current.get(anchor.id)
        if (!el) continue
        projVec.copy(anchor.vec).project(camera)
        const inFront = projVec.z < 1 && projVec.z > -1
        const nudge = LABEL_OFFSETS[anchor.id] || { dx: 0, dy: 0 }
        const sx = (projVec.x * 0.5 + 0.5) * cw + (isDesktop ? nudge.dx : nudge.dx * 0.5)
        const sy = (-projVec.y * 0.5 + 0.5) * ch + (isDesktop ? nudge.dy : nudge.dy * 0.5)

        if (!inFront || sx < -40 || sx > cw + 40 || sy < -40 || sy > ch + 40) {
          el.style.opacity = '0'
          el.style.pointerEvents = 'none'
        } else {
          el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`
          el.style.opacity = '1'
          el.style.pointerEvents = 'auto'
        }
      }
    }

    animate()

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      controls.removeEventListener('start', onControlStart)
      controls.removeEventListener('end', onControlEnd)
      controls.dispose()
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
      regionalTexture.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      {/* Three.js WebGL Mount */}
      <div
        ref={containerRef}
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'pan-y' }}
      />

      {/* Subtle left-side scrim keeping Hero text & CTAs crisp across all 4 times of day */}
      <div
        className="pointer-events-none absolute inset-0 transition-colors duration-1000"
        style={{
          background: `linear-gradient(92deg, ${activeTheme.scrimColor} 0%, rgba(0,0,0,0.22) 38%, rgba(0,0,0,0) 62%)`,
        }}
      />

      {/* Crisp Circular Photo-Thumbnail Markers Projected Directly onto the Flat Upright Map */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {visiblePlaces.map((place) => {
          const isHovered = hoveredId === place.id
          const isSelected = selectedId === place.id
          const isActive = isHovered || isSelected
          const sizeClass = showAllPlaces
            ? place.featured
              ? 'h-8 w-8 sm:h-9 sm:w-9'
              : 'h-6 w-6 sm:h-7 sm:w-7'
            : place.featured
              ? 'h-9 w-9 sm:h-10 sm:w-10'
              : 'h-7 w-7 sm:h-8 sm:w-8'

          return (
            <button
              key={place.id}
              type="button"
              ref={(node) => {
                if (node) markerDomRefs.current.set(place.id, node)
                else markerDomRefs.current.delete(place.id)
              }}
              onMouseEnter={() => handleMarkerEnter(place)}
              onMouseLeave={handleMarkerLeave}
              onFocus={() => handleMarkerEnter(place)}
              onBlur={handleMarkerLeave}
              onPointerDown={handleMarkerPointerDown}
              onClick={(e) => handleMarkerClick(place, e)}
              aria-label={`Preview ${place.name}`}
              className={`group absolute left-0 top-0 flex flex-col items-center focus:outline-none cursor-pointer transition-opacity duration-200 ${
                isActive ? 'z-40' : place.featured ? 'z-20' : 'z-10'
              }`}
              style={{ willChange: 'transform, opacity' }}
            >
              <span
                className={`relative block overflow-hidden rounded-full border-2 border-white bg-slate-900 transition-transform duration-200 ${sizeClass} ${
                  isActive ? 'scale-125' : 'group-hover:scale-120'
                }`}
                style={{
                  boxShadow: isActive
                    ? `0 0 0 3px ${place.color}, 0 0 20px ${place.color}, 0 8px 20px rgba(0,0,0,0.5)`
                    : isNightLike
                      ? `0 0 10px ${place.color}88, 0 4px 12px rgba(0,0,0,0.6)`
                      : '0 6px 14px rgba(15,23,42,0.38)',
                }}
              >
                <img
                  src={imgSrc(place.image)}
                  alt={place.name}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </span>

              <span
                className={`mt-0.5 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[9px] font-bold tracking-wide shadow backdrop-blur-md transition-all duration-150 ${
                  isActive
                    ? 'bg-slate-950/92 text-white border border-white/30 scale-105 opacity-100'
                    : showAllPlaces
                      ? 'opacity-0'
                      : place.featured
                        ? 'bg-slate-950/65 text-white/95 border border-white/15 opacity-95'
                        : 'opacity-0 group-hover:opacity-100 bg-slate-950/80 text-white'
                }`}
              >
                {place.name}
              </span>
            </button>
          )
        })}
      </div>

      {/* Anchored Glassmorphic Destination Preview Card (fits cleanly on narrow mobile screens too) */}
      {activeCard && !detailPlace && (
        <div
          className="absolute bottom-16 left-3 right-3 z-30 mx-auto max-w-sm overflow-hidden rounded-2xl border border-white/25 bg-slate-950/84 text-white shadow-2xl backdrop-blur-xl sm:left-auto sm:right-5 sm:mx-0 sm:w-80"
          role="dialog"
          aria-label={`${activeCard.place.name} destination preview`}
        >
          <div className="relative h-36 w-full overflow-hidden bg-slate-900">
            <img
              src={imgSrc(activeCard.place.image)}
              alt={activeCard.place.name}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
            <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5 pr-9">
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950 shadow"
                style={{ backgroundColor: activeCard.place.color }}
              >
                {activeCard.place.category}
              </span>
              {activeCard.place.province && (
                <span className="inline-block rounded-full border border-white/25 bg-slate-950/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  {activeCard.place.province.replace(' Province', '')}
                </span>
              )}
            </div>
            {activeCard.locked && (
              <button
                type="button"
                onClick={closeCard}
                aria-label="Close destination preview"
                className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-950/65 text-xs text-white/85 backdrop-blur transition hover:bg-slate-950/90 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            )}
            <h3 className="absolute bottom-2.5 left-3.5 right-3.5 text-lg font-bold leading-tight drop-shadow">
              {activeCard.place.name}
            </h3>
          </div>

          <div className="p-3.5">
            <p className="text-xs leading-relaxed text-slate-200 line-clamp-2">
              {activeCard.place.description}
            </p>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-300">
              <span>
                Best time: <strong className="font-semibold text-white">{activeCard.place.bestTime}</strong>
              </span>
              <span className="font-mono text-slate-400">
                {activeCard.place.lat.toFixed(2)}°N, {activeCard.place.lng.toFixed(2)}°E
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
              <button
                type="button"
                onClick={() => {
                  selectedPlaceRef.current = activeCard.place.id
                  setSelectedId(activeCard.place.id)
                  setDetailPlace(activeCard.place)
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-sky-400 cursor-pointer"
              >
                Explore <span aria-hidden="true">→</span>
              </button>
              <Link
                href={activeCard.place.route}
                className="text-[11px] font-medium text-sky-300 transition hover:text-sky-200"
              >
                All Places
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Rich Destination Detail Drawer */}
      {detailPlace && (
        <div
          className="absolute right-4 top-6 bottom-16 z-40 flex w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-white/25 bg-slate-950/88 text-white shadow-2xl backdrop-blur-2xl"
          role="dialog"
          aria-modal="false"
          aria-label={`${detailPlace.name} details`}
        >
          <div className="relative h-48 shrink-0 overflow-hidden bg-slate-900">
            <img
              src={imgSrc(detailPlace.image)}
              alt={detailPlace.name}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
            <button
              type="button"
              onClick={() => setDetailPlace(null)}
              aria-label="Close destination details"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/65 text-sm text-white backdrop-blur transition hover:bg-white hover:text-slate-900 cursor-pointer"
            >
              ✕
            </button>
            <div className="absolute bottom-3 left-4 right-4">
              <div className="flex flex-wrap gap-1.5">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950"
                  style={{ backgroundColor: detailPlace.color }}
                >
                  {detailPlace.category}
                </span>
                <span className="rounded-full border border-white/25 bg-slate-950/55 px-2.5 py-0.5 text-[10px] font-medium text-white">
                  {detailPlace.province}
                </span>
              </div>
              <h3 className="mt-1.5 text-2xl font-serif font-semibold leading-tight">
                {detailPlace.name}
              </h3>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <p className="text-sm leading-relaxed text-slate-200">{detailPlace.description}</p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Best Time</div>
                <div className="mt-0.5 font-semibold text-white">{detailPlace.bestTime}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Region</div>
                <div className="mt-0.5 font-semibold text-white">{detailPlace.region}</div>
              </div>
              <div className="col-span-2 border-t border-white/10 pt-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Coordinates</div>
                <div className="mt-0.5 font-mono text-slate-200">
                  {detailPlace.lat.toFixed(4)}°N, {detailPlace.lng.toFixed(4)}°E
                </div>
              </div>
            </div>

            {detailPlace.highlights?.length > 0 && (
              <div className="mt-4">
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Top Highlights
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {detailPlace.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-100"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 border-t border-white/10 bg-slate-950/70 p-4">
            <Link
              href={detailPlace.route}
              className="btn-blue flex-1 rounded-xl py-2.5 text-center text-xs font-semibold"
            >
              Explore Destinations →
            </Link>
            <button
              type="button"
              onClick={() => setDetailPlace(null)}
              className="rounded-xl border border-white/20 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Subtle Bottom-Right Controls (wrap neatly on mobile without overflowing) */}
      <div className="absolute bottom-3 left-3 right-3 z-30 flex flex-wrap items-center justify-end gap-1.5 sm:bottom-5 sm:left-auto sm:right-5 sm:gap-2">
        <button
          type="button"
          onClick={() => setShowAllPlaces((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/55 px-3 py-1.5 text-xs font-medium text-white shadow-md backdrop-blur-md transition hover:bg-slate-950/75 cursor-pointer"
          title="Toggle between 15 iconic landmarks and all 45 destinations"
        >
          <span>{showAllPlaces ? `Showing All ${SRI_LANKA_PLACES.length}` : '15 Highlights'}</span>
        </button>

        {previewOpen && (
          <div className="flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/65 p-1 text-[11px] text-white shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() => setManualThemeId(null)}
              className={`rounded-full px-2.5 py-0.5 font-medium transition cursor-pointer ${
                manualThemeId === null ? 'bg-sky-500 text-white' : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              Live
            </button>
            {Object.values(TIME_THEMES).map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => setManualThemeId(theme.id)}
                className={`rounded-full px-2.5 py-0.5 font-medium transition cursor-pointer ${
                  manualThemeId === theme.id ? 'bg-white text-slate-900' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {theme.shortLabel}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setPreviewOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/55 px-3.5 py-1.5 text-xs font-medium text-white shadow-md backdrop-blur-md transition hover:bg-slate-950/75 cursor-pointer"
          title="Click to preview different times of day"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              manualThemeId ? 'bg-amber-300' : 'animate-pulse bg-emerald-400'
            }`}
          />
          <span>
            {manualThemeId ? 'Preview' : 'Live'} • {activeTheme.label}
          </span>
        </button>
      </div>
    </div>
  )
}
