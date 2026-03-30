import Button from "./Button";
import Slider from "../Slider";

const steps = [
  "Peel the protective paper of the adhesive",
  "Place the frames against the wall and press firmly.",
  "Enjoy! (and feel free to rearrange).",
];

const Hero = () => {
  return (
    <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 pt-8 md:px-6 md:pb-20 md:pt-12 xl:px-[51px] lg:mb-[121px] lg:pb-0 lg:pt-0">
      <div
        aria-hidden="true"
        className="hidden w-full max-w-full lg:block lg:aspect-[1440/1628]"
      />

      <div className="mx-auto -mt-20 flex w-full max-w-[728px] flex-col items-center gap-4 px-2 text-center sm:gap-6 lg:absolute lg:left-1/2 lg:top-[8%] lg:-translate-x-1/2 lg:px-0 xl:top-[157px] xl:gap-[25px]">
        <h1 className="bg-[linear-gradient(93.35deg,_#000000_-0.92%,_#494949_101.49%)] bg-clip-text text-[34px] font-semibold leading-[100%] text-transparent sm:text-[44px] md:text-[56px] lg:text-[72px]">
          A wonderful way to <br className="hidden sm:block" /> Transform your
          walls.
        </h1>

        <p className="w-full max-w-[680px] px-2 text-[16px] font-medium leading-[150%] text-[#000000] sm:px-6 sm:text-[18px] md:px-12 md:text-[20px] lg:px-0">
          No matter your decorating style, we&apos;ve got the tricks that can
          give life to your walls and bring out your true personality.
        </p>

        <Button
          text="Square Your Photos"
          bg="bg-[linear-gradient(92.96deg,_#ED1C25_-1.33%,_#ED1C25_106.26%)]"
          font="text-[15px] sm:text-[16px] lg:text-[20px]"
        />

        <img
          src="/assets/Group.svg"
          alt=""
          className="mt-17"

        />
      </div>

      <div className="relative mx-auto mt-10 w-full max-w-[320px] sm:max-w-[380px] md:mt-12 md:max-w-[460px] lg:absolute lg:-bottom-[6%] lg:right-[5%] lg:mt-0 lg:w-[45%] lg:max-w-none xl:w-[49%]">
        <div className="w-full overflow-hidden shadow-[0_28px_60px_-30px_rgba(0,0,0,0.35)]">
          <div className="relative aspect-square overflow-hidden bg-[#081626]">
            <Slider />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-[640px] flex-col gap-6 lg:absolute lg:left-[5%] lg:-bottom-[10%] lg:mt-0 lg:w-[40%] lg:max-w-[520px] xl:bottom-0 xl:w-auto xl:max-w-[558px] xl:gap-[27px]">
        <h2 className="bg-[linear-gradient(93.35deg,_#000000_-0.92%,_#494949_101.49%)] bg-clip-text text-[32px] font-semibold leading-[100%] text-transparent sm:text-[40px] md:text-[52px] lg:text-[72px]">
          It&apos;s so simple, even a child can do it.
        </h2>

        <div className="flex flex-col gap-4 sm:gap-5 lg:gap-[22px]">
          {steps.map((step, index) => (
            <div key={step} className="flex items-start gap-[12px]">
              <span className="mt-[2px] flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ED1C25] text-[12px] font-semibold leading-[100%] text-white sm:h-8 sm:w-8 sm:text-[13px]">
                {index + 1}
              </span>

              <p className="text-[15px] font-medium leading-[140%] text-[#000000] sm:text-[17px] md:text-[18px] xl:text-[20px]">
                {step}
              </p>
            </div>
          ))}
        </div>

        <Button
          text="Square Your Photos"
          bg="bg-[linear-gradient(92.96deg,_#ED1C25_-1.33%,_#ED1C25_106.26%)]"
          font="text-[15px] sm:text-[16px] lg:text-[20px]"
        />
      </div>
    </div>
  );
};

export default Hero;
