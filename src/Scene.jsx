import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Sphere, Box, Torus, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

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
    float noise = snoise(position * 1.4 + uTime * 0.25) * uDistort;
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
    vec3 color = mix(uColor1, uColor2, clamp(fresnel + sin(uTime * 0.8) * 0.2, 0.0, 1.0));
    float iridescent = sin(vPosition.x * 2.5 + uTime * 0.8) * 0.5 + 0.5;
    color += iridescent * 0.16;
    gl_FragColor = vec4(color, 0.9);
  }
`

const COLOR_MAP = {
  home: ['#6366f1', '#a855f7'],
  projects: ['#ec4899', '#f43f5e'],
  services: ['#8b5cf6', '#06b6d4'],
  about: ['#10b981', '#06b6d4'],
  journey: ['#f59e0b', '#a855f7'],
  contact: ['#f59e0b', '#ef4444']
}

function ShaderSphere({ position, targetColor1, targetColor2 }) {
  const meshRef = useRef()
  const c1 = useMemo(() => new THREE.Color(targetColor1), [])
  const c2 = useMemo(() => new THREE.Color(targetColor2), [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistort: { value: 0.34 },
      uColor1: { value: new THREE.Color(targetColor1) },
      uColor2: { value: new THREE.Color(targetColor2) }
    }),
    []
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    uniforms.uTime.value += dt
    c1.set(targetColor1)
    c2.set(targetColor2)
    uniforms.uColor1.value.lerp(c1, dt * 3)
    uniforms.uColor2.value.lerp(c2, dt * 3)

    if (meshRef.current) {
      meshRef.current.rotation.y += dt * 0.18
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 48, 48]} position={position}>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </Sphere>
  )
}

function ParticleField() {
  const ref = useRef()
  const particles = useMemo(() => {
    const count = 350
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 18
      positions[i3 + 1] = (Math.random() - 0.5) * 18
      positions[i3 + 2] = (Math.random() - 0.5) * 16
    }
    return positions
  }, [])

  useFrame((_, delta) => {
    if (ref.current) {
      const dt = Math.min(delta, 0.05)
      ref.current.rotation.y += dt * 0.04
      ref.current.rotation.x += dt * 0.02
    }
  })

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  )
}

export default function Scene({ activeSection, mouseRef }) {
  const groupRef = useRef()
  const colors = COLOR_MAP[activeSection] || COLOR_MAP.home

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.18) * 0.25
      groupRef.current.rotation.x = Math.cos(t * 0.14) * 0.08
    }

    if (mouseRef?.current) {
      const targetX = mouseRef.current.x * 0.45
      const targetY = mouseRef.current.y * 0.25
      state.camera.position.x += (targetX - state.camera.position.x) * Math.min(1, dt * 4)
      state.camera.position.y += (targetY - state.camera.position.y) * Math.min(1, dt * 4)
      state.camera.lookAt(0, 0, 0)
    }
  })

  return (
    <>
      <color attach="background" args={['#0a0a0f']} />
      <fog attach="fog" args={['#0a0a0f', 8, 22]} />

      <ambientLight intensity={0.35} />
      <pointLight position={[8, 8, 8]} intensity={1.4} color={colors[0]} />
      <pointLight position={[-8, -8, -6]} intensity={0.9} color={colors[1]} />

      <ParticleField />

      <group ref={groupRef}>
        <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
          <ShaderSphere position={[3.2, 0.2, -1.5]} targetColor1={colors[0]} targetColor2={colors[1]} />
        </Float>

        <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1}>
          <Box args={[1.3, 1.3, 1.3]} position={[-3.2, 1.2, -2.5]}>
            <meshStandardMaterial color={colors[0]} wireframe emissive={colors[0]} emissiveIntensity={0.4} />
          </Box>
        </Float>

        <Float speed={1.4} rotationIntensity={1} floatIntensity={0.8}>
          <Torus args={[0.7, 0.24, 12, 36]} position={[-2.6, -1.7, -1.5]}>
            <meshStandardMaterial color="#e5e7eb" metalness={0.75} roughness={0.2} emissive={colors[1]} emissiveIntensity={0.25} />
          </Torus>
        </Float>
      </group>

      <gridHelper args={[26, 20, '#1f2937', '#111827']} position={[0, -3.2, 0]} />
    </>
  )
}
