import Image from 'next/image'

const points = [
    {
        title: "Lead the business",
        text: "Hotel operations and leadership, commercial and revenue strategy, sales and marketing, and financial performance and cost control provide the foundations for accountable management.",
    },
    {
        title: "Build the experience",
        text: "Recruitment and talent development, guest experience, procurement and operational efficiencies support the people and processes behind hotel performance.",
    },
    {
        title: "Navigate change",
        text: "Pre-opening, transition and repositioning support, together with maintenance and capital planning, help an asset move from one stage of its lifecycle to the next.",
    },
]

export default function HotelManagement() {
    return (
        <section id="hotel-management" className="scroll-mt-32 bg-white pb-17 lg:pb-17">
            <div className="container grid grid-cols-1 gap-10 border-b border-gray-300 pb-17 lg:grid-cols-2 lg:gap-16">

                {/* Left: image */}
                <div className="relative min-h-[420px] overflow-hidden lg:min-h-0">
                    <Image
                        src="/services/Hotel-Management.webp"
                        alt="Hotel entrance walkway at dusk"
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>

                {/* Right: content */}
                <div>
                    <p className="text-[15px] font-medium uppercase tracking-[0.10em] text-text">
                        Hotel Management
                    </p>

                    {/* heading */}
                    <h2 className="heading-3 mt-3 max-w-[460px]">
                        Operational expertise. Owner alignment.
                    </h2>

                    <p className="mt-5 text-[15px] leading-[1.9]">
                        Day-to-day decisions shape the value of a hotel. Our management approach
                        brings operational leadership, commercial discipline and attention to the
                        guest experience together, with the owner&apos;s investment objectives at
                        its centre.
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
                        An operating approach that connects guest experience, team capability and
                        financial discipline.
                    </blockquote>
                </div>
            </div>
        </section>
    );
}