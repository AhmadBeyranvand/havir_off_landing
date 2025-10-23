'use client'
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import SplitText from "../SplitText";
import { useEffect, useRef, useState } from "react";

export default function Intro() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [introHeight, setIntroHeight] = useState(0)
    useEffect(() => {
        setIntroHeight((containerRef.current?.clientHeight || 0) + 320/* Header height = 80rem->320px */)
    }, [])
    return (
        <div ref={containerRef} className="relative max-w-7xl mx-auto lg:py-2 py-10 min-h-screen flex lg:flex-row flex-col lg:justify-between justify-center items-center">
            {/* <div className="absolute w-[700px] h-[700px] bg-radial from-sky-400/20 blur-[1000px]  right-0"></div>
            <div className="absolute w-[700px] h-[700px] bg-radial from-light-purple/20 blur-[1000px] bottom-0 left-0"></div> */}
            <div className="xl:w-3/5 lg:w-1/2 w-full lg:mx-4 mx-8 lg:my-4 sm:my-12 my-0 flex flex-col">
                <div className="p-5  max-w-xl mx-auto">
                    <SplitText
                        text="میدونی تا حالا چند تا مشتری رو به خاطر دیده نشدن توی اینترنت از دست دادی؟"
                        className="text-royal-purple font-bold mx-auto text-center sm:text-3xl text-xl text-justify space-y-5"
                        delay={100}
                        duration={0.6}
                        ease="power3.out"
                        splitType="words"
                        from={{ opacity: 0, y: 40 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                    />
                    <p className="text-gray-700 lg:text-2xl text-xl sm:my-10 my-4 text-center">ما کمک می‌کنیم آن‌ها شما را پیدا کنند</p>
                    <DotLottieReact onClick={() => { scrollTo({ top: introHeight, behavior: "smooth" }) }} className="cursor-pointer invert opacity-50 w-24 mx-auto" src="/assets/lotties/MouseScroll.json" loop autoplay />
                </div>
            </div>
            <div className="lg:w-3/4 w-full m-4">
                <DotLottieReact src="/assets/lotties/BusinessProblem.lottie" loop autoplay />
            </div>
        </div>

    )
}