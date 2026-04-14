import React, { Suspense } from "react";
import styled from 'styled-components';
import Navbar from './Navbar';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";

const Section = styled.div`
  height: 100vh;
  scroll-snap-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  @media only screen and (max-width: 768px) {
    height: 200vh;
  }
`;

const Container = styled.div`
  height: 100%;
  scroll-snap-align: center;
  width: 1400px;
  display: flex;
  justify-content: space-between;

  @media only screen and (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`;

const Title = styled.h1`
  font-size: 74px;

  @media only screen and (max-width: 768px) {
    text-align: center;
  }
`;

const Left = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;

  @media only screen and (max-width: 768px) {
    flex: 1;
    align-items: center;
  }
`;

const WhatIDo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Line = styled.img`
  height: 30px;
  
`;

const Subtitle = styled.h2`
  color: #181d1a;
`;

const Description = styled.p`
  font-size: 20px;
  color: #a9b8a9;
  @media only screen and (max-width: 768px) {
    padding: 20px;
    text-align: center;
  }
`;

const Button = styled.button`
  background-color: #181d1a;
  color: #7c8477;
  font-weight: 500;
  width: 100px;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

const Right = styled.div`
  flex: 3;
  position: relative;
  @media only screen and (max-width: 768px) {
    flex: 1;
    width: 100%;
  }
`;

const Img = styled.img`
  width: 800px;
  height: 600px;
  object-fit: contain;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  animation: animate 2s infinite ease alternate;

 

  @media only screen and (max-width: 768px) {
    width: 400px;
    height: 400px;
  }

  @keyframes animate {
    to {
      transform: translateY(10px);
    }
  }
`;

const Intro = () => {
  return (
    <Section>
      <Navbar/>
      <Container>
        <Left>
          <Title>Nicolás. Díaz. Ulloa.</Title>
          <WhatIDo>
            <Line src="./img/charge.svg"/>
            <Subtitle>Computer Science Engineer IT (%70...)</Subtitle>
          </WhatIDo>
          <Description>Game Design, Web Dev, Software Dev</Description>
          <Button>Learn More</Button>
        </Left>
        <Right>
        <Canvas>
            <Suspense fallback={null}>
              <OrbitControls enableZoom={false} />
              <ambientLight intensity={1} />
              <directionalLight position={[4, 0, 1]} />
              <Sphere args={[1, 100, 200]} scale={2.4}>
                <MeshDistortMaterial
                  color="#181d1a"
                  attach="material"
                  distort={0.5}
                  speed={1}
                />
              </Sphere>
            </Suspense>
          </Canvas>
        <Img src="./img/me3.png" />
        </Right>
      </Container>
    </Section>
  )
}

export default Intro