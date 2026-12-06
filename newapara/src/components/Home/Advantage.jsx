'use client'

import {useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {advantageData} from '@/Data/advantageData.js'

export default function Advantage() {
    // openId = which accordion item is open (1 = first item open at start)
    // null = all closed
    const [openId, setOpenId] = useState(1)

    return (
        <section className="bg-gray-100 py-16 lg:py-24">
            <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

                {/* Left: image */}
                <div className="relative aspect-14/13 overflow-hidden">
                    <Image
                        src="/home/who-we-are-apara.webp"
                        alt="Apara hotel interior"
                        fill
                        sizes="(min-width: 1024px) 60vw, 100vw"
                        className="object-cover"
                    />
                </div>

                {/* Right: content */}
                <div className="lg:max-w-[580px]">
                    <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                        The Apara Advantage
                    </p>

                    {/* heading-2 */}
                    <h2 className="heading-2 mt-4">
                        We see the hotel.
                        <span className="block italic">And the investment.</span>
                    </h2>

                    <p className="mt-5 text-[15px] leading-[1.9]">
                        Hospitality performance is shaped by connected decisions. 
                        We consider the relationship between capital, operations, brand, and 
                        guest experience through the lens of ownership to create long-term value.
                    </p>

                    {/* Accordion */}
                    <div className="mt-4">
                        {/* MAPPING: one accordion row for every item in advantageData */}
                        {advantageData.map((item) => {
                            const isOpen = openId === item.id

                            return (
                                <div key={item.id} className="border-b border-gray-300">

                                    {/* Title row (click to open or close) */}
                                    <button
                                        type="button"
                                        onClick={() => setOpenId(isOpen ? null : item.id)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between py-4 text-left"
                                    >
                                        <span className="font-body text-[15px] font-semibold text-primary">
                                            {item.title}
                                        </span>
                                        <span className="text-[15px] text-primary">
                                            {isOpen ? "×" : "+"}
                                        </span>
                                    </button>

                                    {/* Text: smooth open and close
                                        grid-rows-[1fr] = open, grid-rows-[0fr] = closed */}
                                    <div
                                        className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="max-w-[540px] pb-5 text-[15px] leading-[1.9]">
                                                {item.text}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* btn-third */}
                    {/* <Link href="/about-us" className="btn-third mt-8 font-semibold">
                        Explore Our Approach
                    </Link> */}
                </div>
            </div>
        </section>
    );
}