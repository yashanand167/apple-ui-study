import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans p-5">
      <div className="relative flex-1 w-full rounded-3xl overflow-hidden shadow-sm">
        <Image
          src="/Image.jpg"
          alt="background"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}
