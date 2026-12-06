import Link from 'next/link'
const disciplines = [
    {
        title: "Hotel Advisory",
        text: "Feasibility, investment strategy, brand and operator selection.",
        link: "/services",
    },
    {
        title: "Hotel Design and Project Management",
        text: "Concept, cost, brand alignment and project coordination.",
        link: "/services",
    },
    {
        title: "Hotel Management",
        text: "Hotel leadership, commercial strategy and guest experience.",
        link: "/services",
    },
    {
        title: "Hotel Asset Management",
        text: "Asset reviews, capital planning and long-term value.",
        link: "/services",
    },
]

export default function Perspective() {
    return (
        <section className="bg-[#f7f7f7] py-16 lg:py-20">
            {/* container = our CSS (1280px, centered) */}
            <div className="container">

                {/* small label */}
                <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-secondary">
                    Connected by design
                </p>

                {/* heading */}
                <h2 className="heading-2 mt-3">
                    One perspective.
                    <span className="block">Every stage of the journey.</span>
                </h2>

                {/* Four columns */}
                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 border-t border-gray-400 pt-8 sm:grid-cols-2 lg:grid-cols-4">

                    {/* MAPPING: one column for every item in the disciplines list */}
                    {disciplines.map((item) => (
                        <div key={item.title}>
                            <h3 className="text-[29px] leading-[1.2]">
                                <Link
                                    href={item.link}
                                    className="duration-300 hover:text-secondary"
                                >
                                    {item.title}
                                </Link>
                            </h3>

                            <p className="mt-4 max-w-[240px] text-[15px] leading-[1.9]">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}