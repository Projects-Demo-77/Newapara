import Link from 'next/link'
import Image from 'next/image'

export default function Projects() {
    return (
        <section className="bg-white py-16 lg:py-22">
            <div className="container">
                {/* small label */}
                <p className="text-[15px] font-medium uppercase tracking-[0.10em] text-text">
                    The World of Hospitality
                </p>

                {/* heading-2*/}
                <h2 className="heading-2 mt-3">
                    Distinctive assets.
                    <span className="block">Individual ambitions.</span>
                </h2>
                <p className="mt-4 text-[15px] lg:max-w-[540px]">Our experience across diverse markets helps connect local positioning, investment decisions, and operational requirements to support each asset’s unique objectives.</p>

                {/* Images grid */}
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* Image 1 */}
                    <Link href="/projects" className="group relative block aspect-[467/328] overflow-hidden">
                        <Image
                            src="/home/Projects-2.webp"
                            alt="Hotel city view at dusk"
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </Link>

                    {/* Image 2 */}
                    <Link href="/projects" className="group relative block aspect-[467/328] overflow-hidden">
                        <Image
                            src="/home/Projects-1.webp"
                            alt="Island resort with overwater villas"
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </Link>
                </div>

                {/* Button on the right */}
                <div className="mt-8 flex justify-between lg:justify-between">
                    {/* btn-third */}
                    <Link href="/projects" className="btn-third">
                        View Projects
                    </Link>
                    <Link href="/destinations" className="btn-third">
                        View Destinations
                    </Link>
                </div>
            </div>
        </section>
    );
}