import { OrbitControls, Stage } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import Reactlogo from './Reactlogo'

const WebDesign = () => {
  return (
    <Canvas camera={{ position: [10, 5, 10], fov: 25 }}>
      <Stage  intensity={0.05} >
      <OrbitControls enableZoom={false} autoRotate rotateSpeed={50} enableRotate={false}/>
        <mesh position={[15, 1, 0]} scale={[0.08, 0.08, 0.08]} rotation={[0, -2.25, 0]}>
        <Reactlogo/>
        </mesh>
    
      </Stage>
    </Canvas>
  )
}

export default WebDesign