import Image from 'next/image'

const points = [
    {
        title: "Choose the right partner",
        text: "Hotel operator search and selection, brand fit and positioning, hotel management agreement negotiations, and franchise and operator structure considerations help align partnerships with ownership objectives.",
    },
    {
        title: "Assess the opportunity",
        text: "Market and feasibility studies, investment due diligence, hotel investment strategy, and assessment of management proposals and commercial terms support informed investment decisions.",
    },
    {
        title: "Reconsider the direction",
        text: "Repositioning and rebranding, brand conversion and termination advisory help owners assess when an asset's strategy or operating relationship needs to evolve.",
    },
]

export default function HotelAdvisory() {
    return (
        <section id="hotel-advisory" className="scroll-mt-32 bg-white py-1 lg:py-1">
            {/* container */}
            <div className="container grid grid-cols-1 gap-10 border-y border-gray-300 py-18 lg:grid-cols-2 lg:gap-16">

                {/* Left: image */}
                <div className="relative min-h-[420px] overflow-hidden lg:min-h-0">
                    <Image
                        src="/services/hotel-advisory.webp"
                        alt="Hotel exterior at dusk"
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>

                {/* Right: content */}
                <div>
                    <p className="text-[15px] font-medium uppercase tracking-[0.10em] text-text">
                        Hotel Advisory
                    </p>

                    {/* heading */}
                    <h2 className="heading-2 text-[46px] mt-3">
                        Clarity for consequential
                        <span className="block">decisions.</span>
                    </h2>

                    <p className="mt-5 text-[15px] leading-[1.9]">
                        The right strategy begins with the right questions. We support owners,
                        investors and developers in evaluating opportunities, choosing operators
                        and negotiating commercial structures that reflect the needs of the asset.
                    </p>

                    {/* Points */}
                    <div className="mt-6">
                        {/* MAPPING: one row for every item in the points list
                            border-t = line above each row */}
                        {points.map((item) => (
                            <div key={item.title} className="border-t border-gray-300 py-4">
                                <h3 className="font-body text-[15px] font-semibold text-primary">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-[15px] leading-[1.9]">{item.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="mt-2 border-l border-primary pl-4 font-heading text-[24px] font-medium leading-[1.4] text-primary">
                        An informed view of the opportunity, the available options and the
                        commercial implications of each decision.
                    </blockquote>
                </div>
            </div>
        </section>
    );
}