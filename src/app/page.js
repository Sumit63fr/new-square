import Image from "next/image";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <section className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden lg:block"
      >
        <div className="relative mx-auto w-full max-w-[1440px] px-4 md:px-6 xl:px-[51px]">
          <Image
            src="/assets/Bg-image.png"
            alt=""
            width={1440}
            height={1628}
            priority
            className="h-auto w-full max-w-full object-contain md:h-[1000px] lg:h-auto"
            sizes="(max-width: 768px) 100vw, (max-width: 1440px) calc(100vw - 48px), 1440px"
          />
        </div>
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
      </div>
    </section>
  );
}
