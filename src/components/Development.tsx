import { OrbitControls, Stage } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import Pythonlogo from './Pythonlogo'
import Javalogo from './Javalogo'

const Development = () => {
  return (

<Canvas camera={{ position: [10, 4, 10], fov: 10 }}>
<Stage intensity={0.3}>
<OrbitControls enableZoom={false}  enableRotate={false}/>
  {/* Primer modelo */}
  <mesh position={[14, 1, 0]} scale={[0.1, 0.1, 0.1]} rotation={[0, -2.25, 0]}>

  <Pythonlogo/>
    
  </mesh>

  {/* Segundo modelo */}
  <mesh position={[2.5, 2, 0]} scale={[2.5, 2.5, 2.5]} rotation={[0, -1.5, 0]}>
    <Javalogo/>
    
  </mesh>
 
</Stage>
</Canvas>
  )
}

export default Development