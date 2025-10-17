'use client'
import Image from "next/image";
import logo from "./logo.svg"
import trinculoMenu from "./trinculo_nav.module.css"
import { useState } from "react";

enum menuItemEnum {
  whySite, potofolio, usersComment, calculator
}

export default function HeaderNav() {

  const [activeItem, setActiveItem] = useState<menuItemEnum>()

  return (
    <header className="bg-white/75 backdrop-blur-lg rounded-full px-2 border-royal-prurple/50 border mt-4 flex items-center [&>*]:transition-all ">
      <a href="." className="m-2">
        <Image src={logo} alt="هاویر وب" width={150} />
      </a>
      <nav className={"menu " + trinculoMenu.trinculo}>
        <ul className="flex">
          <li onClick={()=>{setActiveItem(menuItemEnum.whySite)}} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.whySite ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>چرا باید سایت داشته باشیم؟</span></a></li>
          <li onClick={()=>{setActiveItem(menuItemEnum.potofolio)}} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.potofolio ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>نمونه‌کار ها</span></a></li>
          <li onClick={()=>{setActiveItem(menuItemEnum.usersComment)}} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.usersComment ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>نظرات مشتریان</span></a></li>
          <li onClick={()=>{setActiveItem(menuItemEnum.calculator)}} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.calculator ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>محاسبه‌گر</span></a></li>
        </ul>
      </nav>
      <a href="#" className="bg-royal-purple hover:bg-light-purple text-white rounded-full py-2 px-4 mr-10">استعلام قیمت</a>
    </header>
  )
}