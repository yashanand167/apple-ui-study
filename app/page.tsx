import Desktop from "@/components/apple/desktop-view-component";
import StackedCards from "@/components/stacked-cards";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex items-center justify-center flex-col flex-1 bg-zinc-50 font-sans p-5">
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
        
        <section className="w-full mt-10">
          <Desktop />
        </section>

      </div>
    </>
  );
}
