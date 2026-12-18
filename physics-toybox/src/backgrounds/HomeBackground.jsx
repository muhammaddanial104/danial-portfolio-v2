import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * ============================================================================
 * DANIAL® — Panel 1: Silky Obsidian Ribbon Waves & Ember Motes (Home Background)
 * ============================================================================
 *
 * VISUAL CONCEPT (Design 4 Reference Match):
 * - Deep calm obsidian velvet space (#07080E)
 * - Sweeping translucent dark-silk liquid ribbon waves with fine parallel
 *   smoked-glass contour strands flowing diagonally across the viewport
 * - Subtle interactive mouse displacement & parallax shimmer
 * - Delicate floating Sunset Coral (#FF884B) & Electric Violet (#A855F7) bokeh embers
 */

const silkVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const silkFragmentShader = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseStrength;
  uniform float uGlobalOpacity;
  uniform float uReducedMotion;
  uniform vec2 uResolution;

  varying vec2 vUv;

  // Smooth value noise for organic silk flow
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Renders one translucent dark-silk wave ribbon with fine parallel contour strands
  vec3 renderSilkRibbon(vec2 uv, float t, float baseY, float amp, float freq, float phase, float width, vec3 tintColor) {
    // Organic sweeping wave curve
    float wave = baseY
      + sin(uv.x * freq + t * 0.45 + phase) * amp
      + cos(uv.x * (freq * 0.55) - t * 0.30 + phase * 1.3) * (amp * 0.55)
      + (noise(vec2(uv.x * 2.2 + t * 0.12, phase)) - 0.5) * (amp * 0.5);

    // Subtle mouse ripple interaction
    if (uReducedMotion < 0.5 && uMouseStrength > 0.01) {
      float mDist = length(uv - (uMouse * 0.5 + 0.5));
      wave += sin(mDist * 9.0 - t * 3.0) * exp(-mDist * 3.8) * 0.035 * uMouseStrength;
    }

    float dist = uv.y - wave;
    float absDist = abs(dist);

    // Soft translucent smoked-glass body of the ribbon
    float body = exp(-pow(absDist / width, 1.65)) * 0.26;

    // Fine silky parallel contour strands inside the ribbon
    float strandFreq = 95.0 / max(width * 5.0, 0.4);
    float strands = pow(0.5 + 0.5 * sin(dist * strandFreq + sin(uv.x * 4.0 + t * 0.4) * 1.4), 5.0);
    float strandMask = exp(-pow(absDist / (width * 0.85), 1.8));
    float silkLines = strands * strandMask * 0.24;

    // Delicate luminous rim along upper/lower crest edge
    float edgeHighlight = exp(-pow((absDist - width * 0.38) / (width * 0.18), 2.0)) * 0.14;

    return tintColor * (body + silkLines + edgeHighlight);
  }

  void main() {
    if (uGlobalOpacity <= 0.002) {
      discard;
    }

    vec2 uv = vUv;
    float t = uReducedMotion > 0.5 ? 2.4 : uTime * 0.55;

    // Deep obsidian velvet base (#07080F)
    vec3 bg = vec3(0.027, 0.031, 0.059);

    // Subtle diagonal dark slate-indigo gradient depth
    bg += vec3(0.014, 0.018, 0.036) * smoothstep(0.0, 1.0, uv.x * 0.6 + (1.0 - uv.y) * 0.4);

    // Palette for translucent dark-silk ribbons (smoked titanium / cool slate / whisper violet)
    vec3 slateSilk  = vec3(0.28, 0.33, 0.48);
    vec3 silverSilk = vec3(0.42, 0.47, 0.62);
    vec3 violetSilk = vec3(0.36, 0.30, 0.54);

    vec3 waves = vec3(0.0);

    // Primary sweeping ribbon across middle-left to upper-right (matching reference flow)
    waves += renderSilkRibbon(uv, t, 0.34 + uv.x * 0.18, 0.095, 3.2, 0.4, 0.145, slateSilk);

    // Secondary intersecting ribbon flowing gently underneath
    waves += renderSilkRibbon(uv, t * 0.88, 0.22 + uv.x * 0.22, 0.085, 2.7, 2.1, 0.13, silverSilk);

    // Subtle upper-right atmospheric silk fold behind AI Agent Card
    waves += renderSilkRibbon(uv, t * 0.72, 0.46 + uv.x * 0.14, 0.070, 3.8, 4.2, 0.115, violetSilk) * 0.75;

    vec3 color = bg + waves;

    // Subtle ambient coral/violet atmospheric glow behind right-side AI card zone
    float cardGlowCoral = exp(-pow(length((uv - vec2(0.58, 0.42)) * vec2(1.4, 1.8)), 2.0) * 3.8) * 0.055;
    float cardGlowViolet = exp(-pow(length((uv - vec2(0.80, 0.48)) * vec2(1.4, 1.6)), 2.0) * 3.5) * 0.075;
    color += vec3(1.0, 0.38, 0.32) * cardGlowCoral;
    color += vec3(0.66, 0.33, 0.97) * cardGlowViolet;

    // Gentle vignette around edges for high-contrast editorial focus
    vec2 centered = uv - 0.5;
    float vig = smoothstep(0.95, 0.15, dot(centered, centered) * 1.45);
    color = mix(vec3(0.022, 0.025, 0.045), color, clamp(vig + 0.22, 0.0, 1.0));

    gl_FragColor = vec4(color, uGlobalOpacity);
  }
`

const emberVertexShader = `
  uniform float uTime;
  uniform float uReducedMotion;
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;

    float t = uReducedMotion > 0.5 ? 0.0 : uTime * aSpeed;
    pos.y += sin(t + aPhase) * 0.18;
    pos.x += cos(t * 0.7 + aPhase) * 0.12;

    vAlpha = 0.45 + 0.45 * sin(t * 1.4 + aPhase * 2.0);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (240.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const emberFragmentShader = `
  precision highp float;
  uniform float uGlobalOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (uGlobalOpacity <= 0.002) discard;
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 2.6);
    gl_FragColor = vec4(vColor, glow * vAlpha * uGlobalOpacity * 0.85);
  }
`

export default function HomeBackground({ opacity = 1, reducedMotion = false }) {
  const groupRef = useRef()
  const { viewport, size } = useThree()

  const targetMouse = useRef({ x: 0, y: 0 })
  const smoothedMouse = useRef({ x: 0, y: 0 })
  const mouseStrength = useRef(0)

  const silkUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseStrength: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
      uGlobalOpacity: { value: opacity },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reducedMotion]
  )

  const emberUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
      uGlobalOpacity: { value: opacity },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reducedMotion]
  )

  // Curated subtle floating coral/orange & violet ember motes matching the reference
  const emberGeometry = useMemo(() => {
    const count = 22
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const speeds = new Float32Array(count)
    const phases = new Float32Array(count)
    const colors = new Float32Array(count * 3)

    const coral = new THREE.Color('#FF6B4A')
    const orange = new THREE.Color('#FF9654')
    const violet = new THREE.Color('#A855F7')

    for (let i = 0; i < count; i++) {
      // Spread subtly across the viewport
      positions[i * 3 + 0] = (Math.sin(i * 12.9898) * 0.5) * viewport.width * 0.95
      positions[i * 3 + 1] = (Math.cos(i * 78.233) * 0.5) * viewport.height * 0.85
      positions[i * 3 + 2] = -0.5

      scales[i] = 0.22 + (i % 4) * 0.11
      speeds[i] = 0.25 + (i % 5) * 0.08
      phases[i] = i * 1.37

      const pick = i % 3 === 0 ? coral : i % 3 === 1 ? orange : violet
      colors[i * 3 + 0] = pick.r
      colors[i * 3 + 1] = pick.g
      colors[i * 3 + 2] = pick.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [viewport.width, viewport.height])

  useEffect(() => {
    return () => {
      emberGeometry.dispose()
    }
  }, [emberGeometry])

  useEffect(() => {
    if (reducedMotion) return

    let timeoutId
    const handlePointerMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -(e.clientY / window.innerHeight) * 2 + 1
      targetMouse.current = { x, y }
      mouseStrength.current = 1.0
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        mouseStrength.current = 0.0
      }, 600)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      clearTimeout(timeoutId)
    }
  }, [reducedMotion])

  useFrame((state) => {
    if (!groupRef.current) return

    if (opacity <= 0.005) {
      if (groupRef.current.visible) groupRef.current.visible = false
      return
    }
    if (!groupRef.current.visible) groupRef.current.visible = true

    silkUniforms.uGlobalOpacity.value = opacity
    emberUniforms.uGlobalOpacity.value = opacity

    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime()
      silkUniforms.uTime.value = elapsed
      emberUniforms.uTime.value = elapsed

      smoothedMouse.current.x = THREE.MathUtils.lerp(smoothedMouse.current.x, targetMouse.current.x, 0.05)
      smoothedMouse.current.y = THREE.MathUtils.lerp(smoothedMouse.current.y, targetMouse.current.y, 0.05)
      silkUniforms.uMouse.value.set(smoothedMouse.current.x, smoothedMouse.current.y)
      silkUniforms.uMouseStrength.value = THREE.MathUtils.lerp(
        silkUniforms.uMouseStrength.value,
        mouseStrength.current,
        0.05
      )
    }
  })

  return (
    <group ref={groupRef}>
      {/* Full-viewport silky obsidian liquid ribbon shader */}
      <mesh position={[0, 0, -1.2]}>
        <planeGeometry args={[viewport.width * 1.15, viewport.height * 1.15, 1, 1]} />
        <shaderMaterial
          vertexShader={silkVertexShader}
          fragmentShader={silkFragmentShader}
          uniforms={silkUniforms}
          transparent={true}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle floating Sunset Coral & Electric Violet micro-embers */}
      <points geometry={emberGeometry}>
        <shaderMaterial
          vertexShader={emberVertexShader}
          fragmentShader={emberFragmentShader}
          uniforms={emberUniforms}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
