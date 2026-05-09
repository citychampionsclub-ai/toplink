"use client";
import Image from "next/image";
import Link from "next/link";
import { PiUser } from "react-icons/pi";
import { TbMenu } from "react-icons/tb";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";
import { useSession } from "next-auth/react"
import Avatar from '@mui/material/Avatar';


export default function Navbar() {

    const { data: session } = useSession()
    // Removed: console.log(session); - Was logging undefined during build


    const [navOpen, setNavOpen] = useState(false)

    const navLinks = [
        {
            label: "Home",
            url: "/"
        },
        {
            label: "About Us",
            url: "/about"
        },
        {
            label: "Recipes",
            url: "/recipes"
        },
        {
            label: "Share Recipe",
            url: "/share"
        },
        {
            label: "Favorites",
            url: "/favorite"
        },
        {
            label: "Categories",
            url: "/category"
        }
    ]
    return (
        <main className="flex items-center justify-between md:px-10 md:py-3 p-3 shadow-md">
            <Link href={"/"} className="z-50">
                <Image
                    src={"/logo.png"}
                    alt="logo"  
                    width={100}
                    height={100}
                    className="w-16 h-16"
                    loading="eager"
                />Toplink
            </Link>

            {/* Tablet and Desktop Nav */}
            <div className="flex items-center gap-10 ml-auto px-10 max-md:hidden">
                {
                    navLinks.map((item, index) => (
                        <Link key={index} href={item.url} className="hover:text-purple-700 transition-colors duration-200">{item.label}</Link>
                    ))
                }
            </div>

            {/* Mobile nav */}
            <div
              className={`bg-white w-full md:hidden fixed top-0 left-0 right-0 h-dvh items-center flex-col pt-20 gap-15 z-40 overflow-y-auto ${
                navOpen ? "flex" : "hidden"
              }`}
            >
                {navLinks.map((item, index) => (
                  <Link
                    key={index}
                    href={item.url}
                    className="hover:text-purple-700 transition-colors duration-200 text-2xl text-center w-full px-6"
                    onClick={() => setNavOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
            </div>

            {session ? (
              <Link href={"/profile"} className="z-50">
                <Avatar alt={session?.user?.name} src={session?.user?.image} />
              </Link>
            ) : (
              <Link
                className="flex items-center gap-1 hover:text-purple-700 transition-all duration-200 max-md:ml-auto z-50"
                href={"/signin"}
              >
                <p className="max-md:hidden">Sign In</p>
                <PiUser className="max-md:text-2xl text-lg" />
              </Link>
            )}

            <button onClick={() => setNavOpen(!navOpen)} className="text-2xl md:hidden ml-5 z-50">
                {
                    navOpen ? <IoMdClose /> : <TbMenu />
                }
            </button>
        </main>
    )
}
