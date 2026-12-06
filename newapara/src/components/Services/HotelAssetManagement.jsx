import Image from 'next/image'

const points = [
    {
        title: "Understand the asset",
        text: "Asset performance reviews, financial and operational benchmarking, and budget and forecast reviews establish an informed picture of the hotel's position.",
    },
    {
        title: "Enhance performance",
        text: "Revenue and profitability optimisation, sales and marketing strategy, and asset enhancement planning turn analysis into actions that support ownership objectives.",
    },
    {
        title: "Plan for lasting value",
        text: "Repositioning and rebranding, capital investment planning, owner reporting and performance monitoring, and brand and operator relationship management keep the long-term plan in view.",
    },
]

export default function HotelAssetManagement() {
    return (
        <section id="hotel-asset-management" className="scroll-mt-32 bg-white pb-3 lg:pb-3">
            <div className="container grid grid-cols-1 gap-10 border-gray-300 pb-17 lg:grid-cols-2 lg:gap-16">

                {/* image */}
                <div className="relative order-1 min-h-[420px] overflow-hidden lg:order-2 lg:min-h-0">
                    <Image
                        src="/services/Hotel-Asset-Management.webp"
                        alt="Hotel tower in a city skyline"
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>

                {/* Left on desktop: content */}
                <div className="order-2 lg:order-1">
                    <p className="text-[15px] font-medium uppercase tracking-[0.10em] text-text">
                        Hotel Asset Management
                    </p>

                    {/* heading */}
                    <h2 className="heading-3 mt-3 max-w-[420px]">
                        Protect value. Improve performance.
                    </h2>

                    <p className="mt-5 text-[15px] leading-[1.9]">
                        A successful hotel must serve the ambitions of its owner. We connect
                        financial analysis with a practical understanding of operations to
                        identify what is working, what can improve, and where investment can make
                        a difference.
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
                        Clearer visibility of performance. Better alignment with your operator. A
                        considered plan for the future of your asset.
                    </blockquote>
                </div>
            </div>
        </section>
    );
}