import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Laptop() {
  const group = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.12
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.08, 0.025)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.06, 0.025)
  })

  return (
    <group ref={group}>
      <Float speed={1.15} rotationIntensity={0.08} floatIntensity={0.18}>
        {/* Base and keyboard deck */}
        <mesh position={[0, -0.52, 0.12]} rotation={[-0.08, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.35, 0.12, 1.55]} />
          <meshStandardMaterial color="#17263c" metalness={0.82} roughness={0.24} />
        </mesh>
        <mesh position={[0, -0.448, 0.12]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[2.12, 0.018, 1.27]} />
          <meshStandardMaterial color="#263d5b" metalness={0.62} roughness={0.32} />
        </mesh>
        {/* Trackpad */}
        <mesh position={[0, -0.434, 0.55]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.56, 0.012, 0.34]} />
          <meshStandardMaterial color="#526d8e" metalness={0.55} roughness={0.38} />
        </mesh>
        {/* Keyboard rows */}
        {Array.from({ length: 3 }, (_, row) => Array.from({ length: 11 }, (_, col) => (
          <mesh key={`${row}-${col}`} position={[-0.9 + col * 0.18, -0.431, -0.32 + row * 0.16]} rotation={[-0.08, 0, 0]}>
            <boxGeometry args={[0.13, 0.018, 0.105]} />
            <meshStandardMaterial color="#0b1422" metalness={0.4} roughness={0.4} />
          </mesh>
        )))}
        {/* Raised display lid */}
        <group position={[0, -0.44, -0.61]} rotation={[-0.22, 0, 0]}>
          <mesh position={[0, 0.77, 0]} castShadow>
            <boxGeometry args={[2.32, 1.53, 0.085]} />
            <meshStandardMaterial color="#243b59" metalness={0.82} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.77, 0.047]}>
            <boxGeometry args={[2.14, 1.35, 0.012]} />
            <meshStandardMaterial color="#071321" metalness={0.3} roughness={0.18} emissive="#103c72" emissiveIntensity={0.3} />
          </mesh>
          {/* Screen glow and simple interface */}
          <mesh position={[0, 0.78, 0.055]}>
            <planeGeometry args={[1.92, 1.13]} />
            <meshBasicMaterial color="#102947" />
          </mesh>
          <mesh position={[-0.52, 1.15, 0.063]}>
            <planeGeometry args={[0.62, 0.08]} />
            <meshBasicMaterial color="#3d9cff" />
          </mesh>
          <mesh position={[-0.45, 0.92, 0.063]}>
            <planeGeometry args={[0.78, 0.035]} />
            <meshBasicMaterial color="#79b8ed" transparent opacity={0.8} />
          </mesh>
          <mesh position={[-0.52, 0.76, 0.063]}>
            <planeGeometry args={[0.62, 0.035]} />
            <meshBasicMaterial color="#4e82b3" transparent opacity={0.8} />
          </mesh>
          <mesh position={[0.48, 0.72, 0.063]}>
            <planeGeometry args={[0.62, 0.5]} />
            <meshBasicMaterial color="#16436a" />
          </mesh>
          <mesh position={[-0.52, 0.37, 0.063]}>
            <planeGeometry args={[0.62, 0.035]} />
            <meshBasicMaterial color="#4e82b3" transparent opacity={0.8} />
          </mesh>
          {/* Camera dot */}
          <mesh position={[0, 1.51, 0.05]}>
            <sphereGeometry args={[0.018, 16, 16]} />
            <meshStandardMaterial color="#77bfff" emissive="#267dce" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

export default function Scene() {
  return (
    <div className="scene" aria-label="Interactive 3D laptop model">
      <Canvas camera={{ position: [0, 0.8, 5.7], fov: 36 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 5, 5]} intensity={2.5} color="#d5e9ff" />
        <pointLight position={[-3, 1, 2]} intensity={15} color="#1768ff" />
        <pointLight position={[2, -1, -2]} intensity={9} color="#25c5f5" />
        <Laptop />
        <Environment preset="city" />
        <ContactShadows position={[0, -1.38, 0]} opacity={0.3} scale={5} blur={2.8} far={4} />
      </Canvas>
    </div>
  )
}
