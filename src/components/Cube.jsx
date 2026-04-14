import React, { useRef } from 'react'
import {  PerspectiveCamera, RenderTexture, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const Cube = () => {
    const textRef = useRef()
    useFrame(state=> (textRef.current.position.x = Math.sin(state.clock.elapsedTime) * 2))
  return (
    <mesh>
    <boxGeometry />
    <meshStandardMaterial>
    <RenderTexture attach="map">
        <PerspectiveCamera
        makeDefault
        position={[0,0,1]}
        />
        <color attach="background" args={["#181d1a"]}/>
        <Text ref={textRef} fontSize={0.25} color="#d3e4d3">
        0x74A9F1B3 5F!V@0x6E1A4B:
        </Text>
        <Text ref={textRef} fontSize={0.25} color="#7c8477">
        0x74A
        </Text>
        <Text ref={textRef} fontSize={0.25} color="#181d1a">
        0x74A9F1B3 5F!V@0x6E1A4B:
        </Text>
    </RenderTexture>
    </meshStandardMaterial>
</mesh>
  )
}

export default Cube