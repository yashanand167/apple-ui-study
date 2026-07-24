import StackedCards from "@/components/stacked-cards";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="bg-zinc-50 font-sans">
        <div className="flex items-center justify-center flex-col min-h-screen p-5">
          <div className="flex flex-col items-center justify-center gap-2">
            <h1 className="text-4xl font-semibold text-center">Inspired by Apple <br /> <span className="font-normal mt-2 block">Crafted for the Web</span></h1>
            <p className="text-center max-w-prose text-[#616161]">Crafted to explore Apple's design language through
              motion, materials, and interaction reimagined for
              the modern web</p>
          </div>
          <div className="flex items-center justify-center gap-2 mt-5">
            <button className="bg-black px-8 py-3 rounded-xl text-white">
              Explore Components
            </button>
          </div>
        </div>

        <section className="w-full px-5 pb-5">
          <StackedCards />
        </section>
      </div>
    </>
  );
}
