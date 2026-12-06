'use client'

import {useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {usePathname} from 'next/navigation'

export default function Header() {
    // open = mobile menu open or closed
    const [open, setOpen] = useState(false)

    // pathname = current page address, for example "/about-us"
    const pathname = usePathname()

    // Home is active only on "/", other links also stay active on inner pages
    const isActive = (path) =>
        path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(path + "/")

    return (

        <header className="header sticky  top-0 z-50 border-b border-[#E5E5E5]">

            <nav className="container flex flex-wrap lg:gap-[10px] justify-between items-center py-6">

                <Link href="/">
                    {/* width/height = real size of the logo file (change if different)
                        h-10 w-auto = shown at 40px height
                        preload = logo loads first (Next.js 16) */}
                    <Image
                        src="/logo/logo-apara-black.png"
                        width={1280}
                        height={430}
                        className="h-12 w-auto"
                        alt="Apara"
                        preload
                    />
                </Link>

                <div className="flex items-center lg:order-2">
                    <Link href="/contact-us" className="btn-primary hidden lg:inline-flex">
                        Discuss Your Asset
                    </Link>

                    {/* hamburger */}
                    <button
                        type="button"
                        className="text-4xl lg:hidden"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                    >
                        {open ? "✕" : "☰"}
                    </button>
                </div>

                <div
                    className={`${open ? "block" : "hidden"} w-full lg:flex lg:w-auto lg:order-1 lg:ml-auto lg:mr-[30px]`}
                    id="mobile-menu-2"
                >

                    <ul
                        onClick={() => setOpen(false)}
                        className="flex flex-col mt-4 lg:flex-row lg:gap-[35px] lg:mt-0"
                    >

                        <li>
                            <Link
                                href="/"
                                className={`nav-link ${isActive("/") ? "active" : ""}`}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/about-us"
                                className={`nav-link ${isActive("/about-us") ? "active" : ""}`}
                            >
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/services"
                                className={`nav-link ${isActive("/services") ? "active" : ""}`}
                            >
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/projects"
                                className={`nav-link ${isActive("/projects") ? "active" : ""}`}
                            >
                                Projects
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/destinations"
                                className={`nav-link ${isActive("/destinations") ? "active" : ""}`}
                            >
                                Destinations
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/our-team"
                                className={`nav-link ${isActive("/our-team") ? "active" : ""}`}
                            >
                                Our Team
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/contact-us"
                                className={`nav-link ${isActive("/contact-us") ? "active" : ""}`}
                            >
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}