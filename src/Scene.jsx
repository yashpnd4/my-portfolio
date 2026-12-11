import React, { useRef, useMemo, useState, useEffect, memo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Sphere, Box, Torus, Points, PointMaterial, TorusKnot, Ring } from '@react-three/drei'
import * as THREE from 'three'
import { EffectComposer, Bloom, ChromaticAberration, Glitch, Noise, Vignette } from '@react-three/postprocessing'
import { GlitchMode } from 'postprocessing'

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
    color += iridescent * 0.3;

    gl_FragColor = vec4(color, 1.0);
  }
`

// Animated gradient background plane (cheap, always on)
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
    gl_FragColor = vec4(col, 0.35);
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

const SPHERE_POS = [-3, 0, 0]

const ShaderSphere = memo(function ShaderSphere({ position, color1, color2 }) {
  const meshRef = useRef()
  const c1 = useMemo(() => new THREE.Color(color1), [])
  const c2 = useMemo(() => new THREE.Color(color2), [])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uDistort: { value: 0.4 },
    uColor1: { value: new THREE.Color(color1) },
    uColor2: { value: new THREE.Color(color2) }
  }), [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    uniforms.uTime.value = state.clock.elapsedTime
    c1.set(color1)
    c2.set(color2)
    uniforms.uColor1.value.lerp(c1, dt * 4)
    uniforms.uColor2.value.lerp(c2, dt * 4)
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </Sphere>
  )
})

// Lightweight constellation: particles connected by precomputed nearby segments
const Constellation = memo(function Constellation({ color }) {
  const ref = useRef()
  const count = useMemo(() => 70, [])
  const reach = useMemo(() => 4.2, [])
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3] = (Math.random() - 0.5) * 26
      arr[i3 + 1] = (Math.random() - 0.5) * 18
      arr[i3 + 2] = (Math.random() - 0.5) * 26
    }
    return arr
  }, [])
  const segments = useMemo(() => {
    const segs = []
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const xi = positions[i3], yi = positions[i3 + 1], zi = positions[i3 + 2]
      let links = 0
      for (let j = i + 1; j < count && links < 3; j++) {
        const j3 = j * 3
        const dx = xi - positions[j3], dy = yi - positions[j3 + 1], dz = zi - positions[j3 + 2]
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < reach) {
          segs.push(xi, yi, zi, positions[j3], positions[j3 + 1], positions[j3 + 2])
          links++
        }
      }
    }
    return new Float32Array(segs)
  }, [positions, count, reach])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(segments, 3))
    return geo
  }, [segments])
  const material = useMemo(
    () => new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.18 }),
    // Color is updated separately below so the material instance stays stable.
    []
  )

  useEffect(() => {
    material.color.set(color)
  }, [color, material])

  useEffect(() => () => {
    geometry.dispose()
    material.dispose()
  }, [geometry, material])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.04
      ref.current.rotation.x = state.clock.elapsedTime * 0.025
    }
  })

  return (
    <lineSegments ref={ref} geometry={geometry} material={material} frustumCulled={false} />
  )
})

const ParticleField = memo(function ParticleField() {
  const ref = useRef()
  const particles = useMemo(() => {
    const count = 900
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
        size={0.028}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  )
})

// ==================== NEW ENHANCED OBJECTS ====================

// Glowing energy ring system
const EnergyRing = memo(function EnergyRing({ color, speed = 1, radius = 2, position = [0, 0, 0] }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed
    if (ref.current) {
      ref.current.rotation.x = t * 0.5
      ref.current.rotation.z = t * 0.3
      ref.current.position.y = position[1] + Math.sin(t * 0.5) * 0.5
    }
  })
  return (
    <group ref={ref} position={position}>
      {[0, 1, 2].map((i) => (
        <Ring key={i} args={[radius * 0.8, radius * 0.85, 64]}
          position={[0, i * 0.3, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2}
            transparent
            opacity={0.4}
            side="double"
          />
        </Ring>
      ))}
    </group>
  )
})

// Floating crystal shards
const CrystalShard = memo(function CrystalShard({ position, color, speed = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t) * 0.3
      ref.current.rotation.y = t * 0.5
      ref.current.rotation.x = t * 0.3
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <coneGeometry args={[0.5, 1, 4]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} transparent opacity={0.8} />
    </mesh>
  )
})

// Glowing data nodes (network visualization)
const DataNode = memo(function DataNode({ position, color, pulse = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * pulse
    if (ref.current) {
      const base = 0.3
      ref.current.scale.setScalar(base * (1 + Math.sin(t) * 0.2))
    }
  })
  return (
    <mesh ref={ref} position={position} scale={0.3}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} />
    </mesh>
  )
})

// Helix orbit system
const HelixOrbit = memo(function HelixOrbit({ count = 8, color, radius = 2.5, speed = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed
    if (ref.current) {
      ref.current.rotation.y = t * 0.3
    }
  })
  return (
    <group ref={ref}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2
        const height = (i / count) * 2 - 1
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, height, Math.sin(angle) * radius]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
          </mesh>
        )
      }      )}
    </group>
  )
})

// Floating geometric polyhedrons
const PolyhedronFloat = memo(function PolyhedronFloat({ position, color, speed = 1, detail = 0 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed
    if (ref.current) {
      ref.current.position.y = position[1] + Math.cos(t * 0.7) * 0.4
      ref.current.rotation.x = t * 0.4
      ref.current.rotation.y = t * 0.6
      ref.current.rotation.z = t * 0.2
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[0.8, detail]} />
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} emissive={color} emissiveIntensity={0.5} />
    </mesh>
  )
})

// Data stream particles (falling code-like particles)
const DataStream = memo(function DataStream({ color, count = 50 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30
      arr[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    return arr
  }, [count])
  const velocities = useMemo(() => {
    return new Float32Array(count)
      .fill(0)
      .map(() => Math.random() * 0.02 + 0.01)
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current) return
    const time = state.clock.elapsedTime
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] -= velocities[i]
      if (positions[i * 3 + 1] < -15) positions[i * 3 + 1] = 15
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.rotation.y = time * 0.1
  })

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color={color}
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  )
})

// ==================== COLOR MAP (extended) ====================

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

export default function Scene({ activeSection, mouseRef, liteFx }) {
  const groupRef = useRef()
  const [glitchActive, setGlitchActive] = useState(false)

  // Initial glitch pulse shortly after load + periodic burst every 4.5s
  useEffect(() => {
    if (liteFx) {
      setGlitchActive(false)
      return
    }
    let offTimer
    const trigger = () => {
      setGlitchActive(true)
      offTimer = setTimeout(() => setGlitchActive(false), 240)
    }
    const initialTimer = setTimeout(trigger, 1100)
    const interval = setInterval(trigger, 4500)
    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
      clearTimeout(offTimer)
    }
  }, [liteFx])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)
    const camera = state.camera
    const aspect = state.size.width / Math.max(state.size.height, 1)

    // Portrait phones have a very narrow horizontal field of view at the
    // desktop camera distance, which crops most floating objects. Pull the
    // camera back (and widen it slightly) according to the live aspect ratio.
    const targetZ = aspect < 0.65 ? 13.5 : aspect < 0.9 ? 11.5 : aspect < 1.25 ? 9.5 : 8
    const targetFov = aspect < 0.65 ? 58 : aspect < 0.9 ? 54 : 50
    const cameraLerp = Math.min(1, dt * 4)
    camera.position.z += (targetZ - camera.position.z) * cameraLerp
    if ('fov' in camera && Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov = targetFov
      camera.updateProjectionMatrix()
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.3
      groupRef.current.rotation.x = Math.cos(t * 0.15) * 0.1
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

      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color={colors[0]} />
      <pointLight position={[-10, -10, -10]} intensity={1} color={colors[1]} />
      <pointLight position={[0, 5, -5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[15, 0, 0]} intensity={0.6} color={colors[1]} />
      <pointLight position={[-15, 10, -5]} intensity={0.5} color={colors[0]} />

      {/* Subtle animated gradient backdrop behind the 3D group */}
      <GradientPlane c1={gradColors[0]} c2={gradColors[1]} c3={gradColors[2]} />

      <ParticleField />

      {!liteFx && <Constellation color={colors[0]} />}

      {/* Enhanced background visuals */}
      {!liteFx && (
        <>
          <group position={[0, 0, -8]}>
            <EnergyRing color={colors[0]} speed={0.8} radius={4} />
          </group>
          <group position={[0, 0, -10]}>
            <EnergyRing color={colors[1]} speed={1.2} radius={3} />
          </group>
          <group position={[0, 0, -12]}>
            <DataStream color={colors[0]} count={60} />
          </group>
          <group position={[0, 0, -6]}>
            <HelixOrbit count={10} color={colors[1]} radius={3} speed={0.6} />
          </group>
        </>
      )}

      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <ShaderSphere position={SPHERE_POS} color1={colors[0]} color2={colors[1]} />
        </Float>

        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
          <Box args={[1.5, 1.5, 1.5]} position={[0, 1, -2]}>
            <meshStandardMaterial color={colors[0]} wireframe emissive={colors[0]} emissiveIntensity={0.5} />
          </Box>
        </Float>

        <Float speed={1.8} rotationIntensity={2} floatIntensity={1}>
          <Torus args={[0.8, 0.3, 14, 48]} position={[3, -1, -1]}>
            <meshStandardMaterial color="#fff" metalness={0.9} roughness={0.1} emissive={colors[1]} emissiveIntensity={0.3} />
          </Torus>
        </Float>

        <Float speed={2.2} rotationIntensity={1} floatIntensity={2.5}>
          <Sphere args={[0.4, 24, 24]} position={[2, 2, 1]}>
            <meshStandardMaterial color={colors[0]} emissive={colors[0]} emissiveIntensity={3} />
          </Sphere>
        </Float>

        <Float speed={1.2} rotationIntensity={1.5} floatIntensity={1.8}>
          <Torus args={[0.5, 0.15, 12, 40]} position={[-2, -2, 1]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color={colors[1]} metalness={1} roughness={0.2} />
          </Torus>
        </Float>

        {/* NEW: TorusKnot - complex organic shape */}
        <Float speed={1.6} rotationIntensity={2} floatIntensity={1.5}>
          <TorusKnot args={[0.7, 0.25, 100, 16]} position={[-3, 1, -2]}>
            <meshStandardMaterial color={colors[0]} metalness={1} roughness={0.1} emissive={colors[1]} emissiveIntensity={1} />
          </TorusKnot>
        </Float>

        {/* NEW: Crystal shards floating around */}
        <CrystalShard position={[4, 2, -3]} color="#ffffff" speed={1} />
        <CrystalShard position={[-4, -1, -4]} color={colors[1]} speed={0.8} />
        <CrystalShard position={[0, -3, -2]} color={colors[0]} speed={1.2} />

        {/* NEW: Data nodes network */}
        <DataNode position={[5, 0, -5]} color={colors[0]} pulse={1} />
        <DataNode position={[-5, 2, -6]} color={colors[1]} pulse={1.5} />
        <DataNode position={[2, 4, -4]} color="#ffffff" pulse={0.8} />

        {/* NEW: Polyhedron floaters */}
        <PolyhedronFloat position={[1, -2, -3]} color={colors[1]} speed={0.9} detail={1} />
        <PolyhedronFloat position={[-1, 2, -4]} color={colors[0]} speed={1.1} detail={2} />
        <PolyhedronFloat position={[3, -1, -5]} color="#ffffff" speed={0.7} detail={0} />

        {/* NEW: Glowing ring system */}
        <EnergyRing color={colors[0]} speed={1} radius={2.5} position={[0, -1, -3]} />
        <EnergyRing color={colors[1]} speed={0.7} radius={1.5} position={[0, 0, -4]} />

        {/* Helix of small orbiting spheres */}
        <group>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Float key={i} speed={0.8 + i * 0.15} rotationIntensity={1} floatIntensity={1.2}>
              <Sphere
                args={[0.12, 16, 16]}
                position={[Math.cos(i * 0.785) * 2.5, Math.sin(i * 0.785) * 2.5, i * 0.4 - 1.4]}
              >
                <meshStandardMaterial color={colors[i % 2 === 0 ? 0 : 1]} emissive={colors[i % 2 === 0 ? 0 : 1]} emissiveIntensity={2} />
              </Sphere>
            </Float>
          ))}
        </group>

        {/* Glowing ring */}
        <Float speed={1.4} rotationIntensity={2} floatIntensity={0.8}>
          <Torus args={[1.2, 0.08, 16, 60]} position={[0, 3, -3]} rotation={[0, Math.PI / 4, 0]}>
            <meshStandardMaterial color="#ffffff" metalness={1} roughness={0} emissive={colors[0]} emissiveIntensity={2} />
          </Torus>
        </Float>
      </group>

      <gridHelper args={[30, 30, '#222', '#111']} position={[0, -3, 0]} />

      {!liteFx && (
        <EffectComposer mergeMode="none" multisampling={0}>
          <Bloom
            intensity={1.5}
            luminanceThreshold={0.05}
            luminanceSmoothing={0.95}
            mipmapBlur
          />
          <ChromaticAberration offset={[0.002, 0.002]} />
          <Noise opacity={0.04} />
          <Vignette eskil={false} offset={0.3} darkness={0.8} />
          <Glitch
            active={glitchActive}
            mode={GlitchMode.CONSTANT_WILD}
            delay={[0, 0]}
            duration={[0.1, 0.3]}
            strength={[0.3, 0.5]}
            ratio={0.6}
          />
        </EffectComposer>
      )}
    </>
  )
}
