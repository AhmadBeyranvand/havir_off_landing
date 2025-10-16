import LightRays from "@/components/LightRays/LightRays";
import SplitText from "@/components/SplitText";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import logo from "./header/logo.svg"
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="w-full min-h-screen bg-white flex flex-col justify-content items-center">
        <header className="bg-white/75 backdrop-blur-lg rounded-full p-2 border-royal-prurple/50 border mt-4 flex items-center [&>*]:transition-all ">
          <a href="." className="m-2">
            <Image src={logo} alt="هاویر وب" width={150} />
          </a>
          <ul className="mr-10 flex gap-4 [&>li>a]:p-4">
            <li>
              <a href="#">چرا باید سایت داشته باشیم؟</a>
            </li>
            <li>
              <a href="#">نمونه کار‌ها</a>
            </li>
            <li>
              <a href="#">نظرات مشتریان</a>
            </li>
            <li>
              <a href="#">لیست قیمت</a>
            </li>
          </ul>
          <a href="#" className="bg-royal-purple hover:bg-light-purple text-white rounded-full p-3 mr-10">استعلام قیمت</a>
        </header>
        {/* <SplitText
          text="میدونی تا حالا چند تا مشتری رو به خاطر دیده نشدن توی اینترنت از دست دادی؟"
          className="text-royal-purple font-bold mx-auto text-xl"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="words"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
        /> */}
      </div>
      <div className="w-full min-h-screen bg-red-200">
        S
      </div>
    </>
  );
}
