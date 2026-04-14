import Intro from "./components/Intro"
import Skills from "./components/Skills"
import Me from "./components/Me"
import Projects from "./components/projects"
import Contact from "./components/Contact"
import styled from "styled-components"
import Navbar from "./components/Navbar"
import Test from "./components/Test"

const Container = styled.div`
  height: 100vh;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  overflow-y: auto;
  scrollbar-width: none;
  color: #d3e4d3;
  background-color: #7c8477;
  background-size: cover;
  
  &::-webkit-scrollbar{
    display: none;
  }
`;

function App() {

  return (
    <div>
      
      <Container>
      <Intro/>
      <Me/>
      <Skills/>
      <Contact/>
      </Container>
    </div>
  )
}

export default App
