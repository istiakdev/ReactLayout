import React from 'react'
import { Container } from '../layouts/Container'
import { Flex } from '../Flex'
import { Photo } from '../Photo'
import {Profile} from "/src/assets/logo.png"
import { Menu } from '../layouts/Menu'
import { Button } from '../Button'
import { MdWifiCalling3 } from "react-icons/md";

export const Header = () => {
  return (
    <div>
        <Container>
            <Flex className={"justify-between mt-5"}>
<Photo imgSrc={Profile}/>
<Menu></Menu>
<Button className={"bg-red-600 text-white"}>
    <div className="flex">
                  <div>Call Me</div>
                  <div className="mt-1 mx-2"><MdWifiCalling3 /></div>
                </div>
</Button>
            </Flex>
        </Container>
    </div>
  )
}
