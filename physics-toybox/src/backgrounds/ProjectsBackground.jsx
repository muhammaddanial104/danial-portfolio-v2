import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { detectGpuTier, getAdaptiveConfig } from '../utils/adaptiveQuality.js'

/**
 * ============================================================================
 * DANIAL® — Panel 2: Particle Universe & Constellations (Projects Background)
 * ============================================================================
 * 
 * VISUAL CONCEPT:
 * A deep obsidian cosmos populated by luminous electric purple and lavender star nodes.
 * Dynamic geometric constellation lines interconnect nearby stars based on spatial
 * proximity. Mouse pointer interactions gently warp and rotate the stellar field,
 * conveying infinite technical depth.
 * 
 * SHADER & GEOMETRY ARCHITECTURE:
 * 1. Antialiased Circular Points (particleVertexShader / particleFragmentShader):
 *    - Replaces default square point sprites with antialiased circular discs via
 *      `gl_PointCoord` discard and radial smoothstep falloff.
 *    - Depth-dependent perspective sizing creates realistic foreground/background depth.
 * 
 * 2. Constellation Lines (THREE.LineSegments):
 *    - Pre-allocated dynamic buffer for up to 1,200 line segments.
 *    - Proximity threshold connects nodes closer than 2.8 units with alpha scaled
 *      inversely by distance.
 * 
 * 3. Two-Layer Parallax:
 *    - Dynamic interactive foreground nodes (140 stars).
 *    - Ambient background cosmic dust layer (650 micro-stars).
 * 
 * GPU PERFORMANCE OPTIMIZATIONS:
 * - Frame culling: when `opacity <= 0.005`, mesh calculations and buffer updates halt.
 * - Distance evaluations use squared Euclidean distance (`distSq`) to avoid Math.sqrt in loop.
 * 
 * @param {Object} props
 * @param {number} props.opacity - Current interpolated opacity [0.0 - 1.0] from BackgroundManager
 * @param {boolean} props.reducedMotion - Accessibility flag to dampen animation speeds
 */

// Custom Point Shaders for Glowing Violet & Lavender Stars
const particleVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uOpacity;
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vOpacity;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    
    // Depth-based perspective point scaling
    gl_PointSize = aSize * uPixelRatio * (28.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vOpacity = uOpacity;
  }
`

const particleFragmentShader = `
  varying vec3 vColor;
  varying float vOpacity;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);

    // Glowing radial falloff with bright white/lavender core (antialiased without thread discard stalls)
    float alpha = smoothstep(0.5, 0.05, dist) * vOpacity;
    float core = smoothstep(0.2, 0.0, dist) * 0.65;
    vec3 col = vColor + vec3(core);

    gl_FragColor = vec4(col, alpha);
  }
`

export default function ProjectsBackground({ opacity = 1, reducedMotion = false }) {
  const groupRef = useRef()
  const pointsRef = useRef()
  const bgStarsRef = useRef()
  const linesRef = useRef()
  const prevLineCount = useRef(0)
  const activePairs = useRef(new Int16Array(300))
  const activeLineCount = useRef(0)
  const frameCounter = useRef(0)
  const { viewport } = useThree()

  const targetMouse = useRef({ x: 0, y: 0 })
  const smoothedMouse = useRef({ x: 0, y: 0 })
  const mouseStrength = useRef(0)

  // Adaptive rendering configuration based on GPU tier
  const gpuInfo = useMemo(() => detectGpuTier(), [])
  const adaptiveConfig = useMemo(() => getAdaptiveConfig(gpuInfo.tier, viewport.width), [gpuInfo.tier, viewport.width])

  const CONSTELLATION_COUNT = adaptiveConfig.projectsConstellationCount
  const BG_STAR_COUNT = adaptiveConfig.projectsBgStars
  const MAX_LINES = adaptiveConfig.projectsMaxLines
  const CONNECT_DISTANCE = adaptiveConfig.projectsConnectDistance
  const CONNECT_DISTANCE_SQ = CONNECT_DISTANCE * CONNECT_DISTANCE

  // 1. Constellation Nodes (Connected by lines)
  const { positions, velocities, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(CONSTELLATION_COUNT * 3)
    const vel = new Float32Array(CONSTELLATION_COUNT * 3)
    const col = new Float32Array(CONSTELLATION_COUNT * 3)
    const sz = new Float32Array(CONSTELLATION_COUNT)

    const palette = [
      new THREE.Color('#FF5757'), // Neon Coral
      new THREE.Color('#FF884B'), // Sunset Orange
      new THREE.Color('#A855F7'), // Electric Violet
      new THREE.Color('#F9FAFB'), // Bright Silver White
      new THREE.Color('#F59E0B'), // Golden Amber
    ]

    for (let i = 0; i < CONSTELLATION_COUNT; i++) {
      const idx = i * 3
      pos[idx] = (Math.random() - 0.5) * viewport.width * 1.8
      pos[idx + 1] = (Math.random() - 0.5) * viewport.height * 2.0
      pos[idx + 2] = (Math.random() - 0.5) * 4.0 - 0.5

      vel[idx] = (Math.random() - 0.5) * 0.003
      vel[idx + 1] = (Math.random() - 0.5) * 0.003
      vel[idx + 2] = (Math.random() - 0.5) * 0.0015

      const c = palette[Math.floor(Math.random() * palette.length)]
      col[idx] = c.r
      col[idx + 1] = c.g
      col[idx + 2] = c.b

      sz[i] = Math.random() * 2.8 + 2.0
    }

    return { positions: pos, velocities: vel, colors: col, sizes: sz }
  }, [CONSTELLATION_COUNT, viewport.width, viewport.height])

  // 2. Deep Ambient Background Stars (Dense starfield)
  const bgStarsData = useMemo(() => {
    const pos = new Float32Array(BG_STAR_COUNT * 3)
    const col = new Float32Array(BG_STAR_COUNT * 3)
    const sz = new Float32Array(BG_STAR_COUNT)

    const palette = [
      new THREE.Color('#232738'),
      new THREE.Color('#6B7280'),
      new THREE.Color('#A855F7'),
    ]

    for (let i = 0; i < BG_STAR_COUNT; i++) {
      const idx = i * 3
      pos[idx] = (Math.random() - 0.5) * viewport.width * 2.5
      pos[idx + 1] = (Math.random() - 0.5) * viewport.height * 2.5
      pos[idx + 2] = -Math.random() * 6.0 - 2.0

      const c = palette[Math.floor(Math.random() * palette.length)]
      col[idx] = c.r
      col[idx + 1] = c.g
      col[idx + 2] = c.b

      sz[i] = Math.random() * 1.8 + 1.0
    }

    return { positions: pos, colors: col, sizes: sz }
  }, [BG_STAR_COUNT, viewport.width, viewport.height])

  // Preallocated buffer for dynamic constellation line geometry
  const linePositions = useMemo(() => new Float32Array(MAX_LINES * 2 * 3), [MAX_LINES])
  const lineColors = useMemo(() => new Float32Array(MAX_LINES * 2 * 3), [MAX_LINES])

  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3))
    return geo
  }, [linePositions, lineColors])

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uOpacity: { value: opacity },
    }),
    []
  )

  const bgStarUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uOpacity: { value: opacity * 0.75 },
    }),
    []
  )

  useEffect(() => {
    if (reducedMotion) return

    let timer

    const handlePointerMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -(e.clientY / window.innerHeight) * 2 + 1
      targetMouse.current = { x: x * (viewport.width / 2), y: y * (viewport.height / 2) }
      mouseStrength.current = 1.0

      clearTimeout(timer)
      timer = setTimeout(() => {
        gsap.to(mouseStrength, { current: 0.1, duration: 1.2 })
      }, 400)
    }

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0]
        const x = (touch.clientX / window.innerWidth) * 2 - 1
        const y = -(touch.clientY / window.innerHeight) * 2 + 1
        targetMouse.current = { x: x * (viewport.width / 2), y: y * (viewport.height / 2) }
        mouseStrength.current = 0.8
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('touchmove', handleTouchMove)
      clearTimeout(timer)
    }
  }, [viewport.width, viewport.height, reducedMotion])

  useFrame((state) => {
    if (!groupRef.current) return

    // Efficiency check: if invisible, halt calculations
    if (opacity <= 0.005) {
      if (groupRef.current.visible) groupRef.current.visible = false
      return
    }
    if (!groupRef.current.visible) groupRef.current.visible = true

    particleUniforms.uOpacity.value = opacity
    bgStarUniforms.uOpacity.value = opacity * 0.75
    particleUniforms.uTime.value = state.clock.getElapsedTime()

    smoothedMouse.current.x = THREE.MathUtils.lerp(smoothedMouse.current.x, targetMouse.current.x, 0.05)
    smoothedMouse.current.y = THREE.MathUtils.lerp(smoothedMouse.current.y, targetMouse.current.y, 0.05)

    const motionScale = reducedMotion ? 0.0 : 1.0
    const mX = smoothedMouse.current.x
    const mY = smoothedMouse.current.y
    const mStr = mouseStrength.current

    // Update constellation node positions
    const posAttr = pointsRef.current.geometry.attributes.position
    const posArr = posAttr.array

    const halfW = (viewport.width * 1.8) / 2
    const halfH = (viewport.height * 2.0) / 2

    if (!reducedMotion) {
      for (let i = 0; i < CONSTELLATION_COUNT; i++) {
        const idx = i * 3
        posArr[idx] += velocities[idx] * motionScale
        posArr[idx + 1] += velocities[idx + 1] * motionScale
        posArr[idx + 2] += velocities[idx + 2] * motionScale

        if (posArr[idx] > halfW) posArr[idx] = -halfW
        else if (posArr[idx] < -halfW) posArr[idx] = halfW

        if (posArr[idx + 1] > halfH) posArr[idx + 1] = -halfH
        else if (posArr[idx + 1] < -halfH) posArr[idx + 1] = halfH

        // Interactive mouse attraction/repulsion field (squared distance optimization)
        const dx = posArr[idx] - mX
        const dy = posArr[idx + 1] - mY
        const distSq = dx * dx + dy * dy
        const maxDistSq = 6.76 // 2.6 * 2.6

        if (distSq < maxDistSq && distSq > 0.0001 && mStr > 0.02) {
          const dist = Math.sqrt(distSq)
          const force = (1.0 - dist / 2.6) * 0.035 * mStr * motionScale
          posArr[idx] += (dx / dist) * force
          posArr[idx + 1] += (dy / dist) * force
        }
      }
      posAttr.needsUpdate = true
    }

    // Dynamic constellation lines: alternating cadence
    // Frame A (even): Topology discovery over candidate pairs
    // Frame B (odd): Direct O(M) line vertex synchronization with particle positions
    frameCounter.current++
    const shouldRefreshTopology = frameCounter.current % 2 === 0
    const linePosArr = lineGeo.attributes.position.array
    const lineColArr = lineGeo.attributes.color.array

    if (shouldRefreshTopology) {
      let lineIdx = 0
      const pairs = activePairs.current

      for (let i = 0; i < CONSTELLATION_COUNT && lineIdx < MAX_LINES; i++) {
        const i3 = i * 3
        const x1 = posArr[i3]
        const y1 = posArr[i3 + 1]
        const z1 = posArr[i3 + 2]

        for (let j = i + 1; j < CONSTELLATION_COUNT && lineIdx < MAX_LINES; j++) {
          const j3 = j * 3
          const dx = x1 - posArr[j3]
          const dy = y1 - posArr[j3 + 1]
          const dz = z1 - posArr[j3 + 2]
          const distSq = dx * dx + dy * dy + dz * dz

          // Fast squared distance check avoids Math.sqrt on 98% of candidate node pairs
          if (distSq < CONNECT_DISTANCE_SQ) {
            const d = Math.sqrt(distSq)
            const lIdx = lineIdx * 6
            linePosArr[lIdx] = x1
            linePosArr[lIdx + 1] = y1
            linePosArr[lIdx + 2] = z1
            linePosArr[lIdx + 3] = posArr[j3]
            linePosArr[lIdx + 4] = posArr[j3 + 1]
            linePosArr[lIdx + 5] = posArr[j3 + 2]

            const alpha = (1.0 - d / CONNECT_DISTANCE) * 0.42 * opacity

            // Sunset Coral to Orange gradient line
            lineColArr[lIdx] = 1.0 * alpha
            lineColArr[lIdx + 1] = 0.34 * alpha
            lineColArr[lIdx + 2] = 0.34 * alpha
            lineColArr[lIdx + 3] = 1.0 * alpha
            lineColArr[lIdx + 4] = 0.53 * alpha
            lineColArr[lIdx + 5] = 0.29 * alpha

            // Record pair indices for instant sync on interleaved frames
            pairs[lineIdx * 2] = i
            pairs[lineIdx * 2 + 1] = j
            lineIdx++
          }
        }
      }

      // Zero out previously occupied slots if line count decreased
      const prev = prevLineCount.current
      if (lineIdx < prev) {
        for (let k = lineIdx * 6; k < prev * 6; k++) {
          linePosArr[k] = 0
          lineColArr[k] = 0
        }
      }
      prevLineCount.current = lineIdx
      activeLineCount.current = lineIdx

      lineGeo.attributes.position.needsUpdate = true
      lineGeo.attributes.color.needsUpdate = true
      lineGeo.setDrawRange(0, lineIdx * 2)
    } else {
      // Interleaved Frame: fast O(M) endpoint synchronization directly to moving stars
      const count = activeLineCount.current
      const pairs = activePairs.current

      for (let l = 0; l < count; l++) {
        const i3 = pairs[l * 2] * 3
        const j3 = pairs[l * 2 + 1] * 3
        const lIdx = l * 6

        linePosArr[lIdx] = posArr[i3]
        linePosArr[lIdx + 1] = posArr[i3 + 1]
        linePosArr[lIdx + 2] = posArr[i3 + 2]
        linePosArr[lIdx + 3] = posArr[j3]
        linePosArr[lIdx + 4] = posArr[j3 + 1]
        linePosArr[lIdx + 5] = posArr[j3 + 2]
      }

      lineGeo.attributes.position.needsUpdate = true
    }

    // Parallax sway (only when reduced motion is disabled)
    if (!reducedMotion) {
      groupRef.current.rotation.y = smoothedMouse.current.x * 0.025
      groupRef.current.rotation.x = -smoothedMouse.current.y * 0.025
    }
  })

  return (
    <group ref={groupRef}>
      {/* Deep Background Starfield */}
      <points ref={bgStarsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={BG_STAR_COUNT}
            array={bgStarsData.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aColor"
            count={BG_STAR_COUNT}
            array={bgStarsData.colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aSize"
            count={BG_STAR_COUNT}
            array={bgStarsData.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={bgStarUniforms}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Constellation Star Points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={CONSTELLATION_COUNT}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aColor"
            count={CONSTELLATION_COUNT}
            array={colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aSize"
            count={CONSTELLATION_COUNT}
            array={sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={particleUniforms}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Constellation Lines */}
      <lineSegments ref={linesRef} geometry={lineGeo}>
        <lineBasicMaterial
          vertexColors={true}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Subtle Violet Nebula Glow Field */}
      <mesh position={[viewport.width * 0.3, 0.2, -3.0]}>
        <planeGeometry args={[viewport.width * 1.8, viewport.height * 1.8]} />
        <meshBasicMaterial
          color={new THREE.Color('#3B0764')}
          transparent={true}
          opacity={0.16 * opacity}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
