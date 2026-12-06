'use client'

import {useState} from 'react'
import Image from 'next/image'
import {teamData} from '@/Data/teamData.js'

function TeamCard({person, index}) {
    const [open, setOpen] = useState(false)

    return (

        <article
            className={`border-b border-[#E5E5E5] py-12 ${
                index % 2 === 0 ? "md:border-r md:pr-12" : "md:pl-8"
            }`}
        >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-[220px_1fr] sm:gap-9">

                {/* Photo box */}
                <div className="flex h-[264px] w-[220px] items-center justify-center bg-[#f7f7f7]">

                    {/* Round photo only
 */}
                    <div
                        className={`relative h-[160px] w-[160px] overflow-hidden rounded-full ${
                            person.image ? "bg-[#f7f7f7]" : "bg-gray-300"
                        }`}
                    >
                        {person.image && (
                            <Image
                                src={person.image}
                                alt={person.name}
                                fill
                                sizes="160px"
                                className={`rounded-full object-cover ${
        person.preRounded ? "scale-[1.35] object-center" : "object-top"
    }`}
                            />
                        )}
                    </div>
                </div>

                {/* Text */}
                <div>
                    <h3 className="text-[36px] font-medium leading-[1.2]">{person.name}</h3>

                    <p className="mt-3 font-body text-[15px] font-semibold text-primary">
                        {person.role}
                    </p>

                    {/* subtitle is shown only when there is one */}
                    {person.subtitle && (
                        <p className="mt-2 text-[15px] italic">{person.subtitle}</p>
                    )}

                    <p className="mt-3 text-[15px] leading-[1.9]">{person.summary}</p>

                    {/* Read background button */}
                    <div className="mt-5 border-y border-[#E5E5E5]">
                        <button
                            type="button"
                            onClick={() => setOpen(!open)}
                            aria-expanded={open}
                            aria-controls={`bio-${person.id}`}
                            className="flex w-full items-center justify-between py-3 text-left duration-300 hover:text-secondary"
                        >
                            <span className="font-body text-[15px] font-semibold text-primary">
                                Read background
                            </span>
                            <span className="text-[15px] text-primary">{open ? "×" : "+"}</span>
                        </button>

                        {/* Bio */}
                        <div
                            id={`bio-${person.id}`}
                            className={`grid transition-all duration-300 ${
                                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                        >
                            <div className="overflow-hidden">
                                 {/* flex-col gap-3 = space between the paragraphs, pb-4 = space at the bottom */}
                                    <div className="flex flex-col gap-3 pb-4">

                                    {/* MAPPING: one <p> for every paragraph in the bio list
                                     [].concat(...) makes a single text work as a list of one item too */}
                                     {[].concat(person.bio).map((paragraph, i) => (
                                    <p key={i} className="text-[15px] leading-[1.9]">
                                            {paragraph}
                                    </p>
                                     ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default function LeadershipRoster() {
    return (
        <section className="bg-white pb-16 lg:pb-24">
            <div className="container">

                {/* Heading */}
                <div className="grid grid-cols-1 gap-6 border-b border-primary pb-16 md:grid-cols-2 md:items-end md:gap-16">
                    <div>
                        <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                            Leadership Roster
                        </p>
                        {/* heading */}
                        <h2 className="heading-2 mt-3">
                            Experience shaped
                            <span className="block italic">by the whole asset.</span>
                        </h2>
                    </div>

                    <p className="w-full text-[15px] leading-[1.9]">
                        Experienced leaders across the investment, development and operating
                        sides of hospitality. Their complementary backgrounds connect strategy
                        with practical delivery.
                    </p>
                </div>

                {/* Team grid
                    grid-cols-1 = mobile, md:grid-cols-2 = two columns on tablet and desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2">

                    {/* MAPPING: one card for every person in teamData */}
                    {teamData.map((person, index) => (
                        <TeamCard key={person.id} person={person} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}