import HeaderNav from "../components/header/header";

export default function Home() {
  return (
    <>
      <div className="w-full min-h-screen bg-white flex flex-col justify-content items-center">
        <HeaderNav />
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
