"use client";

import Image from "next/image";
import React, { useState } from "react";
import Button from "./Button";
import Icons from "./Icons";
import Button2 from "./Button2";

const navLinks = ["Home", "Offers", "Gift Card", "Contact Us"];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative z-20 py-[17px]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 md:px-6 xl:-pmx-[71px]">
        <div className="shrink-0">
          <Image
            src="/assets/Logo.png"
            alt="Twenty Square You"
            width={91}
            height={38}
          />
        </div>

        <div className="hidden flex-1 items-center justify-center gap-[40px] lg:flex xl:-mr-75">
          {navLinks.map((label) => (
            <a
              key={label}
              href=""
              className="text-[16px] font-normal hover:text-[20px] leading-[100%] text-[#000000]"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center justify-center gap-[10px] lg:flex">
          <Button2
            text="Download App"
            svg={<Icons icon="download" />}
          />
          <Button2 svg={<Icons icon="cart" />} />
          <Button
            text="Sign Up/Log In"
            bg={"bg-[#ED1C25]"}
            font={"text-[16px]"}
          />
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDEDED] bg-white/90 lg:hidden"
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-[2px] w-5 rounded-full bg-[#000000] transition-all duration-300 ${
                isMenuOpen ? "top-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-[2px] w-5 rounded-full bg-[#000000] transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-[2px] w-5 rounded-full bg-[#000000] transition-all duration-300 ${
                isMenuOpen ? "top-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <div
        className={`fixed right-0 top-0 z-50 flex h-screen w-[min(85vw,360px)] flex-col border-l border-[#EDEDED] bg-white p-6 shadow-[-20px_0_60px_-30px_rgba(0,0,0,0.35)] transition-transform duration-300 lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Image
            src="/assets/Logo.png"
            alt="Twenty Square You"
            width={91}
            height={38}
          />

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setIsMenuOpen(false)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDEDED]"
          >
            <span className="relative h-4 w-4">
              <span className="absolute left-0 top-[7px] h-[2px] w-4 rotate-45 rounded-full bg-[#000000]" />
              <span className="absolute left-0 top-[7px] h-[2px] w-4 -rotate-45 rounded-full bg-[#000000]" />
            </span>
          </button>
        </div>

        <div className="mt-10 flex flex-col items-start gap-6">
          {navLinks.map((label) => (
            <a
              key={label}
              href=""
              className="text-[18px] font-normal leading-[100%] text-[#000000]"
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-3">
          <Button2
            text="Download App"
            svg={<Icons icon="download" />}
          />
          <Button2 svg={<Icons icon="cart" />} />
          <Button
            text="Sign Up/Log In"
            bg={"bg-[#ED1C25]"}
            font={"text-[16px]"}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
