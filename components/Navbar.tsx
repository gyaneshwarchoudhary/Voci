import Image from "next/image";
import Link from "next/link";
import React from "react";
import NavItems from "./NavItems";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
const Navbar = () => {
  return (
    <nav className="navbar">
      <Link href="/">
        <div className="flex items-center gap-2.5 cursor-pointer">
          <Image src="/images/logo.svg" alt="logo" width={46} height={44} />
          <span
            className="
    font-voci text-[1.55rem] font-semibold tracking-[-0.5px]
    bg-gradient-to-r from-[#ff2d55] via-[#ff5f6d] to-[#ff9a7a]
    bg-clip-text text-transparent
  "
          >
            Voci
          </span>
        </div>
      </Link>
      <div className="flex items-center gap-8">
        <NavItems />
        <div className="flex items-center gap-2">
          <SignedOut>
            <SignInButton>
              <button className="btn-signin text-white bg-slate-800 hover:bg-slate-950">
                SignIn
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
