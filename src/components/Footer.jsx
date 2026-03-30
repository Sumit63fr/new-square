import Image from "next/image";
import React from "react";
import FooterList from "./FooterList";

const footerSections = [
  {
    heading: "About",
    items: [
      { label: "About Us", href: "#" },
      { label: "FAQ's", href: "#" },
      { label: "Policies", href: "#" },
    ],
  },
  {
    heading: "Products",
    items: [
      { label: "Squares", href: "#" },
      { label: "Gift Cards", href: "#" },
      { label: "Offers", href: "#" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="mt-16 flex w-full flex-col bg-[#F2F2F2] px-4 py-10 sm:mt-20 sm:px-6 sm:py-12 md:px-10 xl:mt-[100px] xl:px-[81px]">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-8">

        {/* Logo */}
        <div className="shrink-0">
          <Image
            src="/assets/Logo2.png"
            alt="Twenty Square"
            width={115}
            height={48}
            className="h-auto w-[100px] sm:w-[115px]"
          />
        </div>

        {/* Nav links */}
        <div className="grid w-full max-w-[420px] grid-cols-2 gap-x-8 gap-y-8 sm:gap-x-12 md:gap-x-20 lg:w-auto lg:max-w-none lg:gap-x-14 xl:-ml-[175px] xl:gap-x-24">
          {footerSections.map((section) => (
            <FooterList
              key={section.heading}
              heading={section.heading}
              items={section.items}
            />
          ))}
        </div>

        {/* Help card */}
        <div className="w-full max-w-[330px] rounded-[16px] bg-[#FFFFFF] p-2 shadow-[-33px_37px_43.8px_-17px_#0000001A] sm:p-3 sm:-rotate-2 lg:self-start lg:-rotate-3">
          <img src="/assets/Footer.png" alt="" />
          <h4 className="text-[22px] font-semibold leading-[100%] sm:text-[24px]">
            Need some help?
          </h4>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded-full border border-[#E3E3E3] bg-[#F2F2F2] px-4 py-2 text-[14px] font-semibold text-[#2B2B2B]">
              Chat With Us
            </button>
            <button className="rounded-full border border-[#E3E3E3] bg-[#F2F2F2] px-4 py-2 text-[14px] font-semibold text-[#2B2B2B]">
              Contact Us
            </button>
          </div>
        </div>
      </div>

      <span className="mt-10 h-[1px] w-full bg-[#0000001A] sm:mt-[59px]"></span>

      {/* Bottom bar */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:mt-8 sm:flex-row sm:items-center lg:mt-[51px]">
        <p className="text-[14px] font-normal leading-[150%] text-[#000000]">
          Twenty Square &copy; 2024. All Rights Reserved.
        </p>
        <div className="flex flex-row items-center gap-[17px]">
          <Image src="/assets/ig.png" alt="Instagram" width={24} height={24} />
          <Image src="/assets/fb.png" alt="Facebook" width={24} height={24} />
          <Image src="/assets/yt.png" alt="YouTube" width={24} height={24} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;