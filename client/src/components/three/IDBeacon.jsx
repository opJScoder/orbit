import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function Ring({ radius, tube, rotation, color, speed, opacity }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.z += delta * speed
  })
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, tube, 10, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.1}
        transparent
        opacity={opacity}
        roughness={0.25}
        metalness={0.3}
      />
    </mesh>
  )
}

function Core({ chargeLevel }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    const pulse = 1 + Math.sin(t * 2) * 0.05 * (0.6 + chargeLevel * 0.15)
    ref.current.scale.setScalar(pulse)
  })
  const intensity = 0.4 + chargeLevel * 0.45
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.62, 2]} />
      <MeshDistortMaterial
        color="#0e1730"
        emissive="#2e6fff"
        emissiveIntensity={intensity}
        distort={0.28}
        speed={1.6}
        roughness={0.15}
        metalness={0.6}
      />
    </mesh>
  )
}

function Rig({ chargeLevel }) {
  const group = useRef()
  useFrame((_, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.25
  })
  const rings = [
    { radius: 1.05, tube: 0.02, rotation: [Math.PI / 2.4, 0, 0], color: '#2e6fff', speed: 0.5 },
    { radius: 1.28, tube: 0.018, rotation: [Math.PI / 3.2, Math.PI / 5, 0], color: '#55e2c9', speed: -0.35 },
    { radius: 1.5, tube: 0.015, rotation: [Math.PI / 1.8, Math.PI / 2.3, 0], color: '#7aa3ff', speed: 0.28 },
  ]
  return (
    <group ref={group}>
      <Core chargeLevel={chargeLevel} />
      {rings.slice(0, Math.max(1, chargeLevel)).map((r, i) => (
        <Ring key={i} {...r} opacity={0.75} />
      ))}
      {chargeLevel >= 3 && (
        <Sparkles count={40} scale={3.2} size={2.4} speed={0.35} color="#7aa3ff" opacity={0.8} />
      )}
    </group>
  )
}

export default function IDBeacon({ chargeLevel = 1, className = '' }) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 4.4], fov: 45 }} dpr={[1, 1.8]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[3, 2, 3]} intensity={30} color="#2e6fff" />
          <pointLight position={[-3, -2, 2]} intensity={18} color="#55e2c9" />
          <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.9}>
            <Rig chargeLevel={chargeLevel} />
          </Float>
        </Suspense>
      </Canvas>
    </div>
  )
}
