'use client'

import {useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {projectsData} from '@/Data/projectsData.js'

// Filter options are made from the data, so a new project with a new market
// or service shows up in the filter by itself. [...new Set()] removes duplicates.
const services = [...new Set(projectsData.map((item) => item.service))]
const markets = [...new Set(projectsData.map((item) => item.market))]

export default function ProjectsList() {
    // "all" = no filter on that dropdown
    const [service, setService] = useState("all")
    const [market, setMarket] = useState("all")

    // A project is shown when it matches BOTH selected filters
    // (a filter set to "all" matches every project)
    const filtered = projectsData.filter(
        (item) =>
            (service === "all" || item.service === service) &&
            (market === "all" || item.market === market)
    )

    // Reset both filters
    const reset = () => {
        setService("all")
        setMarket("all")
    }

    return (
        <section className="bg-white pb-16 lg:pb-24">
            <div className="container">

                {/* Filter bar */}
                <div className="border-b border-[#e3e3e3] py-8">
                    <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-secondary">
                        Refine the selection
                    </p>

                    {/* flex-wrap items-end gap-4 = dropdowns and button in one row, wrap on mobile */}
                    <div className="mt-3 flex flex-wrap items-end gap-6">

                        {/* Service dropdown */}
                        <div>
                            <label
                                htmlFor="service"
                                className="block text-[15px] font-semibold uppercase tracking-[0.1em] text-primary mb-2"
                            >
                                Service
                            </label>
                            <select
                                id="service"
                                value={service}
                                onChange={(e) => setService(e.target.value)}
                                className="mt-1 w-[190px] border border-gray-300 bg-white px-3 py-2 text-[15px] text-primary focus:outline-none focus-visible:border-secondary"
                            >
                                <option value="all">All services</option>
                                {/* MAPPING: one option for every service */}
                                {services.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </div>

                        {/* Market dropdown */}
                        <div>
                            <label
                                htmlFor="market"
                                className="block text-[15px] font-semibold uppercase tracking-[0.1em] text-primary mb-2"
                            >
                                Market
                            </label>
                            <select
                                id="market"
                                value={market}
                                onChange={(e) => setMarket(e.target.value)}
                                className="mt-1 w-[200px] border border-gray-300 bg-white px-3 py-2 text-[15px] text-primary focus:outline-none focus-visible:border-secondary"
                            >
                                <option value="all">All markets</option>
                                {/* MAPPING: one option for every market */}
                                {markets.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </div>

                        {/* CSS: btn-primary = dark button, gold on hover */}
                        <button type="button" onClick={reset} className="btn-primary py-[7px]">
                            Reset filters
                        </button>
                    </div>

                    {/* Read out by screen readers when the filter changes (not visible) */}
                    <p className="sr-only" aria-live="polite">
                        {filtered.length} projects shown
                    </p>
                </div>

                {/* Projects grid */}

                <div className="mt-16 grid grid-cols-1 gap-x-20 gap-y-20 md:grid-cols-2">

                    {/* MAPPING: one card for every project that passes the filter */}
                    {filtered.map((item) => (
                        <article key={item.id} className="group">

                            {/* Image box */}

                            <Link href={item.link} className="relative block aspect-[3/2] overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </Link>

                            {/* Service + location */}
                            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold uppercase tracking-[0.10em] text-secondary">
                                <span>{item.service}</span>
                                <span>{item.location}</span>
                            </div>

                            {/* Title */}
                            <h3 className="mt-3 text-[42px] font-medium leading-[1.2]">{item.title}</h3>

                            <p className="mt-3 text-[15px] leading-[1.9]">{item.text}</p>

                            {/* Link with a line above it
                                CSS: btn-third = text with gold bottom line */}
                            <div className="mt-6 border-t border-gray-300 pt-4">
                                <Link href={item.link} className="btn-third text-[15px] font-semibold">
                                    Explore {item.service}
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Empty message: shown only when no project matches both filters */}
                {filtered.length === 0 && (
                    <p className="mt-12 text-[15px]">
                        No projects match your selection. Please reset the filters.
                    </p>
                )}
            </div>
        </section>
    );
}