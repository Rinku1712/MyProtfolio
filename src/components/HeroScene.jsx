import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, PerformanceMonitor } from '@react-three/drei'
import { easing } from 'maath'
import * as THREE from 'three'

// One draw call per layer: a single THREE.Points holds every particle.
function Particles({ count, radius, color, size, speed }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = radius * Math.cbrt(Math.random()) // cbrt = even density through the volume
      a.set([r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi)], i * 3)
    }
    return a
  }, [count, radius])

  useFrame((_, dt) => { ref.current.rotation.y += dt * speed; ref.current.rotation.x += dt * speed * 0.4 })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color={color} size={size} sizeAttenuation transparent opacity={0.85}
        depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

// Low-poly wireframe core: two counter-rotating icosahedra (80 + 20 faces, trivial for any GPU).
function Core() {
  const outer = useRef(), inner = useRef()
  useFrame((_, dt) => {
    outer.current.rotation.y += dt * 0.15
    inner.current.rotation.y -= dt * 0.25
    inner.current.rotation.x += dt * 0.1
  })
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={outer}><icosahedronGeometry args={[1.35, 1]} /><meshBasicMaterial color="#00F2FE" wireframe transparent opacity={0.4} /></mesh>
      <mesh ref={inner}><icosahedronGeometry args={[0.75, 0]} /><meshBasicMaterial color="#FF0080" wireframe transparent opacity={0.55} /></mesh>
    </Float>
  )
}

// Rig: eases the whole group toward the pointer (damped, so it never snaps or jitters).
function Rig({ mobile, children }) {
  const group = useRef()
  const { viewport } = useThree()
  useFrame((state, dt) => {
    const { x, y } = state.pointer
    const baseX = mobile ? 0 : viewport.width * 0.2
    const baseY = mobile ? 1.1 : 0
    easing.dampE(group.current.rotation, [-y * 0.35, x * 0.5, 0], 0.3, dt)
    easing.damp3(group.current.position, [baseX + x * 0.3, baseY + y * 0.3, 0], 0.4, dt)
  })
  return <group ref={group} scale={mobile ? 0.7 : 1}>{children}</group>
}

export default function HeroScene({ eventSource, active }) {
  const [dpr, setDpr] = useState(1.5)
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  const count = mobile ? 600 : 1600

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={dpr}
      frameloop={active ? 'always' : 'never'}   // stop rendering when the hero is off-screen
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      eventSource={eventSource}                 // track the pointer across the whole hero, not just the canvas
      eventPrefix="client"
    >
      {/* Drops pixel ratio automatically if FPS dips on low-tier devices */}
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
      <Rig mobile={mobile}>
        <Core />
        <Particles count={count} radius={2.6} color="#4FACFE" size={0.025} speed={0.05} />
        <Particles count={Math.floor(count / 3)} radius={3.2} color="#7928CA" size={0.04} speed={-0.03} />
      </Rig>
    </Canvas>
  )
}
