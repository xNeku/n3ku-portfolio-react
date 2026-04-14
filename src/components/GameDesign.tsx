import { OrbitControls, Stage } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import Godotlogo2 from './Godotlogo2' // Asumiendo que este es el modelo .glb
import Blenderlogo from './Blenderlogo'
import Asepritelogo from './Asepritelogo'

const GameDesign = () => {
  return (
    <Canvas camera={{ position: [10, 0, 7], fov: 10 }}>
      <Stage intensity={0.5}>
      <OrbitControls enableZoom={false} autoRotate rotateSpeed={50} enableRotate={false}/>
        {/* Primer modelo */}
        <mesh position={[-2.25, 0.5, 0]} scale={[1.75, 1.75, 1.75]} rotation={[0, -2.25, 0]}>

          <Asepritelogo/>
         
        </mesh>

        {/* Segundo modelo */}
        <mesh position={[0, 1.25, 0]} scale={[0.5, 0.5, 0.5]} rotation={[0, -1.5, 0]}>
          <Godotlogo2 />
         
        </mesh>
       
        {/* Tercer modelo */}
        <mesh position={[2.25, 0.5, 0]} scale={[1.5, 1.5, 1.5]} rotation={[0, -0.5, 0]}>
          <Blenderlogo />
         
        </mesh>
      </Stage>
    </Canvas>
  )
}

export default GameDesign
