import Image from "next/image";

export default function Home() {
  return (
    <div className="wd-full">
      <div>
        <Image
          src="/images/pattern-bg-mobile.png"
          alt="Banner"
          width={375}
          height={300}
          className="w-full h-auto md:hidden"
          sizes="100vw"
        />
        <Image
          src="/images/pattern-bg-desktop.png"
          alt="Banner"
          width={1440}
          height={280}
          className="w-full h-auto hidden md:block"
          sizes="100vw"
        />
      </div>
      <main >
        
      </main>
    </div>
  );
}
