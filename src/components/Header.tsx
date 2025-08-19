"use client";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";

import Wrapper from "./Wrapper";

const navLinks = [
  { href: "/", label: "Features" },
  { href: "/", label: "Teams" },
  { href: "/", label: "Sign in" },
];

const Header = () => {
  return (
    <header className="py-8">
      <Wrapper className="flex items-center justify-between">
        {/* Logo Animation */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Image
            src="/logo.svg"
            alt="Logo"
            width={80}
            height={30}
            className="md:h-[40px] md:w-[138px] lg:h-[51px] lg:w-[176px]"
          />
        </motion.div>

        {/* Nav Links Animation */}
        <motion.nav
          className="flex items-center justify-between gap-6 px-6 md:gap-12 lg:gap-14"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {navLinks.map((link, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { y: -20, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Link
                href={link.href}
                className="cursor-pointer font-[raleway] text-xs font-normal text-white transition duration-300 ease-in-out hover:bg-gradient-to-r hover:from-[#44FFA1] hover:to-[#33cc7d] hover:bg-clip-text hover:font-bold hover:text-transparent md:text-base"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </motion.nav>
      </Wrapper>
    </header>
  );
};

export default Header;
