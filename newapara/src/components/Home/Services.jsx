import Link from 'next/link'
import Image from 'next/image'
import {servicesData} from '@/Data/servicesData.js'

export default function Services() {
    return (
        <section className="bg-white py-16 lg:pb-22">
            <div className="container">

                {/* Top row */}
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                        {/* small label */}
                        <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                            Our Integrated Services
                        </p>
                        {/* heading-2 */}
                        <h2 className="heading-2 mt-3">
                            Expertise that connects.
                            <span className="block">Value that endures.</span>
                        </h2>
                    </div>

                    {/* btn-third */}
                    <Link href="/services" className="btn-third font-semibold">
                        Explore All Services
                    </Link>
                </div>

                {/* Cards grid
                    grid-cols-1 = mobile, sm:grid-cols-2 = tablet, lg:grid-cols-4 = desktop
                    gap-6 = space between cards */}
                <div className="mt-10 grid grid-cols-1 gap-12 lg:gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* MAPPING: one card for every item in servicesData */}
                    {servicesData.map((item) => (
                        <article key={item.id} className="group">

                            {/* Image box */}
                            <Link href={item.link} className="relative block aspect-[15/16] overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </Link>

                            {/* Title */}
                                <h3 className="mt-6 text-[25px] leading-[1.2] lg:min-h-[64px]">
                                    {item.title}
                                </h3>

                            {/* Description */}
                            <p className="mt-4 text-[15px] leading-[1.9]">{item.text}</p>

                            {/* Link */}
                            <Link
                                href={item.link}
                                className="mt-5 inline-block border-b border-primary pb-1 text-[15px] font-medium  tracking-[0.04em] text-primary duration-300 hover:border-secondary hover:text-secondary"
                            >
                                Explore Service
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}