import LightRays from "@/components/LightRays/LightRays";
import SplitText from "@/components/SplitText";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-t from-gray-900 to-gray-600 flex flex-col justify-content items-center">
      <div className="absolute top-0 w-full min-h-screen">
        <LightRays className="absolute " />
      </div>
      <SplitText
        text="میدونی تا حالا چند تا مشتری رو به خاطر دیده نشدن توی اینترنت از دست دادی؟"
        className="text-white font-bold mx-auto mt-auto mb-14 text-xl"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="words"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
      />
      <SplitText
        text="چاره کار داشتن یه سایته"
        className="text-white font-bold mx-auto mb-auto mt-14 text-5xl"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="words"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0}
      />
    </div>
  );
}
