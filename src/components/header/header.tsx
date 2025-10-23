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
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState<boolean>(false)

  return (
    <div className="flex items-center lg:w-auto w-full py-4 relative z-20">
      <div className="w-full h-80 bg-gradient-to-b from-accent-purple/50 absolute z-[-10]"></div>
      <button className="lg:hidden flex flex-col w-10 h-10 lg:mr-0 mr-2 rounded-full justify-center items-center cursor-pointer [&>*]:transition-all" onClick={() => { setMobileMenuIsOpen(!mobileMenuIsOpen) }}>
        <span className={"w-8 h-[2px] bg-royal-purple my-1 rounded transform " + ((mobileMenuIsOpen) ? "rotate-45 translate-x-[-4px] translate-y-[5px]" : "")}></span>
        <span className={"w-8 h-[2px] bg-royal-purple my-1 rounded transform " + ((mobileMenuIsOpen) ? "-rotate-45 -translate-x-1 -translate-y-1 " : "")}></span>
      </button>
      <header className="lg:bg-white/75 bg-white relative backdrop-blur-lg rounded-full px-2 shadow flex items-center justify-between [&>*]:transition-all lg:w-auto w-[90%] mx-auto">
        <a href="." className="m-2">
          <Image src={logo} alt="هاویر وب" width={150} />
        </a>
        <nav className={"lg:flex lg:static absolute lg:bg-transparent bg-white rounded-b-3xl lg:shadow-none shadow overflow-hidden lg:pt-0 pt-10 top-[calc(100%-5*0.25rem)] z-[-10] left-0 right-0 mx-auto menu " 
          + trinculoMenu.trinculo 
          + " " + (!mobileMenuIsOpen? "hidden": "")}>
          <ul className="flex lg:flex-row flex-col mx-auto ">
            <li onClick={() => { setActiveItem(menuItemEnum.whySite) }} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.whySite ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>چرا باید سایت داشته باشیم؟</span></a></li>
            <li onClick={() => { setActiveItem(menuItemEnum.potofolio) }} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.potofolio ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>نمونه‌کار ها</span></a></li>
            <li onClick={() => { setActiveItem(menuItemEnum.usersComment) }} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.usersComment ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>نظرات مشتریان</span></a></li>
            <li onClick={() => { setActiveItem(menuItemEnum.calculator) }} className={trinculoMenu.menuItem + " " + (activeItem == menuItemEnum.calculator ? trinculoMenu.menuItemCurrent : null)}><a href="#" className={trinculoMenu.menuLink}><span className={trinculoMenu.menuHelper}>محاسبه‌گر</span></a></li>
          </ul>
        </nav>
        <a href="#" className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full py-2 px-4 lg:mr-10 lg:text-base text-sm">استعلام قیمت</a>
      </header>
    </div>
  )
}