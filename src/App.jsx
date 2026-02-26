import { useState } from "react";
import "./App.css";


import { Photo } from "./components/Photo";
import Profile from "/src/assets/logo.png";
import { Flex } from "./components/Flex";
import { Menu } from "./components/layouts/Menu";
import { Container } from "./components/layouts/Container";
import { MdWifiCalling3 } from "react-icons/md";
import { Button } from "./components/Button";


function App() {
  return (
    <>
          <Container>
        <Flex className={"justify-between mt-5"}>
          <Photo imgSrc={Profile} />
          <Menu></Menu>
          <Button className={"bg-red-600 text-white"}>
            <div className="flex">
              <div>Call Me</div>
              <div className="mt-1 mx-2"><MdWifiCalling3 /></div>
            </div>
          </Button>
          
        </Flex>
        
      </Container>
    
    </>
  );
}

export default App;
