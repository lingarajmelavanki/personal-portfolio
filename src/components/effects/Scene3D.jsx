import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function CoreShape() {
  const meshRef = useRef()
  const wireRef = useRef()

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.12
      meshRef.current.rotation.y += delta * 0.18
    }
    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * 0.08
      wireRef.current.rotation.y -= delta * 0.14
    }
  })

  return (
    <group>
      {/* Outer wireframe shell */}
      <mesh ref={wireRef} scale={1.6}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Inner solid-ish core */}
      <mesh ref={meshRef} scale={0.85}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          emissive="#06b6d4"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  )
}

/**
 * Scene3D — small ambient 3D decoration built with React Three Fiber.
 * Designed to be lazy-loaded and rendered inside a fixed-size container.
 */
export default function Scene3D({ className = '' }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#06b6d4" />
        <pointLight position={[-4, -3, -4]} intensity={0.8} color="#d946ef" />

        <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
          <CoreShape />
        </Float>
      </Canvas>
    </div>
  )
}
