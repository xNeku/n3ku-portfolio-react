import React from 'react'
import styled from 'styled-components';

const Section = styled.div`
  display: flex;
  justify-content: center;

  @media only screen and (max-width: 768px) {
    width: 100%;
  }
`;

const Container = styled.div`
  width: 1400px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0px;

  @media only screen and (max-width: 768px) {
    width: 100%;
    padding: 10px;
  }
`;

const Logo = styled.img`
    height: 100px;
    transition: transform 1s ease; /* Duración de 0.5s con una transición suave */
    &:hover {
        transform: rotate(725deg) scale(2) translate(0px, 50px) ;
    }
`

const Links = styled.div`
  display: flex;
  align-items: center;
  gap: 50px;
`;


const List = styled.ul`
  display: flex;
  gap: 20px;
  list-style: none;

  @media only screen and (max-width: 768px) {
    display: none;
  }
`;

const ListItem = styled.li`
    cursor: pointer;   
    transition: transform 0.5s ease;

    &:hover {
      transform: scale(1.2);
      color: #181d1a;
    }
`;
const Icons = styled.ul`
  display: flex;
  align-items: center;
  gap: 35px;
  list-style: none;
`;
const Icon = styled.li`
  cursor: pointer;
  transition: transform 0.9s ease, filter 0.9s ease;

  img {
    transition: filter 0.9s ease;
    
  }

  &:hover {
    transform: matrix(1, 0.5, -0.5, 1, 30, 20) scale(1.5);
    img {
      filter: invert(0%) sepia(0%) saturate(250%)  brightness(0%) contrast(108%);
    }
  }
`;


const Navbar = () => {
  return (
    <Section>
        <Container>
        
            <Links>
            <Logo src="./img/logo3.png"/>
            <List>
            <ListItem>Home</ListItem>
            <ListItem>Studio</ListItem>
            <ListItem>Works</ListItem>
            <ListItem>Contact</ListItem>
            </List>
            </Links>
            <Icons>
          {/* Changed the image due to copyright problems */}
              <Icon><a href='https://www.linkedin.com/in/nicol%C3%A1s-d%C3%ADaz-ulloa-5398b9314/' target='_onblank'><img src="./img/linkedin.svg" height={35} width={35}/></a></Icon>
              <Icon><a href='https://github.com/xNeku' target='_onblank'><img src="./img/githubw.svg" height={32} width={30}/></a></Icon>
          
        </Icons>
            </Container>
    </Section>
  )
}

export default Navbar