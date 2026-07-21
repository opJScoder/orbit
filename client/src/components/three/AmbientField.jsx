import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float, Icosahedron, Torus } from '@react-three/drei'

function DriftShape({ position, color, geometry = 'ico', scale = 1, speed = 1 }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.06 * speed
    ref.current.rotation.y += delta * 0.09 * speed
  })
  const Geo = geometry === 'ico' ? Icosahedron : Torus
  const args = geometry === 'ico' ? [1, 0] : [0.7, 0.22, 8, 24]
  return (
    <Float speed={1.1 * speed} rotationIntensity={0.4} floatIntensity={1.4}>
      <Geo ref={ref} args={args} position={position} scale={scale}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          wireframe
          transparent
          opacity={0.55}
        />
      </Geo>
    </Float>
  )
}

export default function AmbientField({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 50 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} intensity={40} color="#2e6fff" />
          <pointLight position={[-6, -3, -4]} intensity={25} color="#55e2c9" />
          <Stars radius={60} depth={30} count={1800} factor={2.4} saturation={0} fade speed={0.6} />
          <DriftShape position={[-3.4, 1.6, -2]} color="#2e6fff" geometry="ico" scale={0.9} speed={0.8} />
          <DriftShape position={[3.6, -1.2, -3]} color="#55e2c9" geometry="torus" scale={1.1} speed={1.2} />
          <DriftShape position={[2.6, 2.4, -4]} color="#7aa3ff" geometry="ico" scale={0.55} speed={1.4} />
          <DriftShape position={[-3, -2.2, -1]} color="#ffb454" geometry="ico" scale={0.4} speed={1.6} />
        </Suspense>
      </Canvas>
    </div>
  )
}
