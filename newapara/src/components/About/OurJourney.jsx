import Link from 'next/link'
import {journeyData} from '@/Data/journeyData.js'

export default function OurJourney() {
    return (
        <section className="bg-white py-16 lg:py-20">
            {/* container  */}
            <div className="container grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-22">

                {/* Left */}
                <div className="lg:sticky lg:top-32">
                    <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                        Our Journey
                    </p>

                    {/* heading */}
                    <h2 className="heading-2 mt-3">
                        From advisory insight
                        <span className="block">to full-service alignment.</span>
                    </h2>

                    <p className="mt-5 max-w-[480px] text-[15px] leading-[1.9]">
                        A business built around ownership. A platform shaped by the full hotel
                        asset lifecycle.
                    </p>

                    {/* btn-third */}
                    <Link href="/contact-us" className="btn-third mt-6 font-semibold">
                        Discuss Your Asset
                    </Link>
                </div>

                {/* Right: timeline */}
                <div className="border-b border-gray-300">

                    {/* MAPPING */}
                    {journeyData.map((item) => (
                        <div
                            key={item.year}
                            className="grid grid-cols-1 gap-4 border-t border-gray-300 py-7 sm:grid-cols-[90px_1fr] sm:gap-6"
                        >
                            <p className="text-[15px] uppercase tracking-[0.10em] text-secondary sm:pt-2">
                                {item.year}
                            </p>

                            <div>
                                <h3 className="text-[29px] leading-[1.2]">{item.title}</h3>
                                <p className="mt-3 max-w-[450px] text-[15px] leading-[1.9]">
                                    {item.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}