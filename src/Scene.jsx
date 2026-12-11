import React, { useRef, useMemo, memo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Sphere, Box, Torus, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing'

// Custom shader for the main morphing iridescent sphere
const vertexShader = `
  uniform float uTime;
  uniform float uDistort;
  varying vec3 vNormal;
  varying vec3 vPosition;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vNormal = normal;
    vPosition = position;

    float noise = snoise(position * 1.5 + uTime * 0.3) * uDistort;
    vec3 newPosition = position + normal * noise;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.0);
    vec3 color = mix(uColor1, uColor2, clamp(fresnel + sin(uTime) * 0.3, 0.0, 1.0));

    float iridescent = sin(vPosition.x * 3.0 + uTime) * 0.5 + 0.5;
    color += iridescent * 0.12;
    color *= 0.72;

    gl_FragColor = vec4(color, 1.0);
  }
`

// Subtle animated gradient backdrop (kept dim so text stays readable)
const gradVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const gradFragment = `
  uniform float uTime;
  uniform vec3 c1;
  uniform vec3 c2;
  uniform vec3 c3;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float a = uTime * 0.15;
    float r1 = sin(length(p - vec2(sin(a), cos(a))) * 1.4 + uTime * 0.2);
    float r2 = cos(length(p - vec2(cos(a * 0.7), sin(a * 0.7))) * 1.1 + uTime * 0.15);
    vec3 col = mix(c1, c2, (r1 * 0.5 + 0.5));
    col = mix(col, c3, (r2 * 0.5 + 0.5) * 0.5);
    gl_FragColor = vec4(col, 0.15);
  }
`

const GradientPlane = memo(function GradientPlane({ c1, c2, c3 }) {
  const ref = useRef()
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    c1: { value: new THREE.Color(c1) },
    c2: { value: new THREE.Color(c2) },
    c3: { value: new THREE.Color(c3) }
  }), [])
  const targets = useMemo(() => ({
    c1: new THREE.Color(c1),
    c2: new THREE.Color(c2),
    c3: new THREE.Color(c3)
  }), [])
  useFrame((state, delta) => {
    const t = Math.min(delta, 0.05) * 3
    uniforms.uTime.value = state.clock.elapsedTime
    targets.c1.set(c1)
    targets.c2.set(c2)
    targets.c3.set(c3)
    uniforms.c1.value.lerp(targets.c1, t)
    uniforms.c2.value.lerp(targets.c2, t)
    uniforms.c3.value.lerp(targets.c3, t)
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.05
  })
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]} position={[0, -1, -22]} scale={[40, 40, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        vertexShader={gradVertex}
        fragmentShader={gradFragment}
        uniforms={uniforms}
      />
    </mesh>
  )
})

function isUiTarget(event) {
  const target = event?.target
  return (
    target instanceof Element &&
    !!target.closest(
      'button, a, input, textarea, select, label, .mm-canvas, .glass-card, .project-card, .faq, .nav-mobile, .nav'
    )
  )
}

// Immediate tactile feedback (the psychology part: a tap should feel alive
// instantly), but only treat a genuine tap — not a scroll drag — as activation.
function useTapPulse(onActivate) {
  const tapRef = useRef(null)
  const pulseRef = useRef(0)
  const spinRef = useRef(0)

  const decay = (delta) => {
    const dt = Math.min(delta, 0.05)
    pulseRef.current = Math.max(0, pulseRef.current - dt * 1.7)
    spinRef.current += dt * pulseRef.current * 3
    return { dt, pulse: pulseRef.current }
  }

  const handlers = {
    onPointerDown: (e) => {
      if (isUiTarget(e)) return
      e.stopPropagation()
      tapRef.current = { x: e.clientX, y: e.clientY, t: performance.now() }
      pulseRef.current = Math.max(pulseRef.current, 0.55)
    },
    onPointerUp: (e) => {
      const tap = tapRef.current
      tapRef.current = null
      if (!tap || isUiTarget(e)) return
      const dist = Math.hypot(e.clientX - tap.x, e.clientY - tap.y)
      if (dist < 14 && performance.now() - tap.t < 600) {
        e.stopPropagation()
        pulseRef.current = 1
        onActivate?.()
      }
    },
    onPointerCancel: () => {
      tapRef.current = null
    },
    onPointerOver: (e) => {
      if (isUiTarget(e)) return
      e.stopPropagation()
      document.body.style.cursor = 'pointer'
    },
    onPointerOut: () => {
      document.body.style.cursor = ''
    }
  }

  return { pulseRef, spinRef, decay, handlers }
}

const ShaderSphere = memo(function ShaderSphere({ position, color1, color2, onActivate }) {
  const meshRef = useRef()
  const c1 = useMemo(() => new THREE.Color(color1), [])
  const c2 = useMemo(() => new THREE.Color(color2), [])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uDistort: { value: 0.28 },
    uColor1: { value: new THREE.Color(color1) },
    uColor2: { value: new THREE.Color(color2) }
  }), [])
  const tap = useTapPulse(onActivate)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const { pulse } = tap.decay(delta)
    uniforms.uTime.value = state.clock.elapsedTime
    c1.set(color1)
    c2.set(color2)
    uniforms.uColor1.value.lerp(c1, dt * 4)
    uniforms.uColor2.value.lerp(c2, dt * 4)
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 + tap.spinRef.current
      meshRef.current.scale.setScalar(1 + pulse * 0.2)
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position} {...tap.handlers}>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </Sphere>
  )
})

const InteractiveBox = memo(function InteractiveBox({ position, color, onActivate }) {
  const ref = useRef()
  const tap = useTapPulse(onActivate)
  useFrame((state, delta) => {
    const { dt, pulse } = tap.decay(delta)
    if (ref.current) {
      ref.current.scale.setScalar(1 + pulse * 0.22)
      ref.current.rotation.y += dt * (0.25 + pulse * 3.5)
      ref.current.rotation.x += dt * (0.15 + pulse * 2)
    }
  })
  return (
    <Box ref={ref} args={[1.15, 1.15, 1.15]} position={position} {...tap.handlers}>
      <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.16} />
    </Box>
  )
})

const InteractiveTorus = memo(function InteractiveTorus({ position, color, onActivate }) {
  const ref = useRef()
  const tap = useTapPulse(onActivate)
  useFrame((state, delta) => {
    const { dt, pulse } = tap.decay(delta)
    if (ref.current) {
      ref.current.scale.setScalar(1 + pulse * 0.2)
      ref.current.rotation.z += dt * (0.3 + pulse * 3)
      ref.current.rotation.x += dt * (0.2 + pulse * 2)
    }
  })
  return (
    <Torus ref={ref} args={[0.75, 0.22, 14, 48]} position={position} {...tap.handlers}>
      <meshStandardMaterial color={color} metalness={0.65} roughness={0.35} emissive={color} emissiveIntensity={0.1} />
    </Torus>
  )
})

const ParticleField = memo(function ParticleField() {
  const ref = useRef()
  const particles = useMemo(() => {
    const count = 260
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 20
      positions[i3 + 1] = (Math.random() - 0.5) * 20
      positions[i3 + 2] = (Math.random() - 0.5) * 20
    }
    return positions
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05
      ref.current.rotation.x = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={0.32}
      />
    </Points>
  )
})

const COLOR_MAP = {
  home: ['#6366f1', '#a855f7'],
  services: ['#8b5cf6', '#06b6d4'],
  projects: ['#ec4899', '#f43f5e'],
  about: ['#10b981', '#06b6d4'],
  actions: ['#f59e0b', '#ef4444'],
  reflections: ['#a855f7', '#6366f1'],
  design: ['#06b6d4', '#10b981'],
  testimonials: ['#f59e0b', '#a855f7'],
  contact: ['#f59e0b', '#ef4444']
}

export default function Scene({ activeSection, mouseRef, liteFx, onObjectActivate }) {
  const groupRef = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)
    const camera = state.camera
    const aspect = state.size.width / Math.max(state.size.height, 1)

    // Portrait phones need the camera pulled back so the few remaining
    // background objects are framed instead of cropped off-screen.
    const targetZ = aspect < 0.65 ? 13.5 : aspect < 0.9 ? 11.5 : aspect < 1.25 ? 9.5 : 8
    const targetFov = aspect < 0.65 ? 58 : aspect < 0.9 ? 54 : 50
    const cameraLerp = Math.min(1, dt * 4)
    camera.position.z += (targetZ - camera.position.z) * cameraLerp
    if ('fov' in camera && Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov = targetFov
      camera.updateProjectionMatrix()
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.12
      groupRef.current.rotation.x = Math.cos(t * 0.15) * 0.05
    }

    const mouseX = mouseRef?.current?.x || 0
    const mouseY = mouseRef?.current?.y || 0
    const targetX = mouseX * 0.5
    const targetY = mouseY * 0.3
    const lerpFactor = Math.min(1, dt * 3.5)
    camera.position.x += (targetX - camera.position.x) * lerpFactor
    camera.position.y += (targetY - camera.position.y) * lerpFactor
    camera.lookAt(0, 0, 0)
  })

  const colors = COLOR_MAP[activeSection] || COLOR_MAP.home
  const gradColors = [
    colors[0],
    colors[1],
    activeSection === 'home' ? '#06b6d4' : colors[0]
  ]

  return (
    <>
      <color attach="background" args={['#0a0a0f']} />
      <fog attach="fog" args={['#0a0a0f', 12, 38]} />

      <ambientLight intensity={0.22} />
      <pointLight position={[10, 10, 10]} intensity={0.7} color={colors[0]} />
      <pointLight position={[-8, -6, -6]} intensity={0.45} color={colors[1]} />
      <pointLight position={[0, 4, -6]} intensity={0.25} color="#ffffff" />

      <GradientPlane c1={gradColors[0]} c2={gradColors[1]} c3={gradColors[2]} />
      <ParticleField />

      {/* Only three quiet background objects remain. Each one reacts to a tap
          and opens its own domain-style transition into another interface. */}
      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <ShaderSphere
            position={[-3.8, 0.3, -2]}
            color1={colors[0]}
            color2={colors[1]}
            onActivate={() => onObjectActivate?.('projects', 'Projects')}
          />
        </Float>

        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
          <InteractiveBox
            position={[3.4, 1.4, -3]}
            color={colors[0]}
            onActivate={() => onObjectActivate?.('design', 'Design')}
          />
        </Float>

        <Float speed={1.8} rotationIntensity={2} floatIntensity={1}>
          <InteractiveTorus
            position={[3.3, -1.6, -3]}
            color={colors[1]}
            onActivate={() => onObjectActivate?.('testimonials', 'AI/ML Journey')}
          />
        </Float>
      </group>

      {!liteFx && (
        <EffectComposer mergeMode="none" multisampling={0}>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.28}
            luminanceSmoothing={0.85}
            mipmapBlur
          />
          <Noise opacity={0.015} />
          <Vignette eskil={false} offset={0.32} darkness={0.62} />
        </EffectComposer>
      )}
    </>
  )
}
