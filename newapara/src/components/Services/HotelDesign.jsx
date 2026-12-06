import Image from 'next/image'

const points = [
    {
        title: "Shape the concept",
        text: "Concept development and planning, design direction and brand alignment, and space planning and operational flow help create a coherent foundation for the project.",
    },
    {
        title: "Make considered choices",
        text: "Hotel construction cost management, capital expenditure prioritisation, brand standards and technical coordination, material and technology considerations, and sustainability and energy efficiency bring long-term performance into design decisions.",
    },
    {
        title: "Connect the stakeholders",
        text: "Coordination between owners, designers, contractors and operators, with pre-opening and project delivery support where applicable, keeps the project aligned from planning to execution.",
    },
]

export default function HotelDesign() {
    return (
        <section id="hotel-design" className="scroll-mt-32 bg-white pb-17 lg:pb-17">
            <div className="container grid grid-cols-1 gap-10 border-b border-gray-300 py-17 lg:grid-cols-2 lg:gap-16">

                {/* Right image */}
                <div className="relative order-1 min-h-[420px] overflow-hidden lg:order-2 lg:min-h-0">
                    <Image
                        src="/services/Design-Project-Management.webp"
                        alt="Hotel restaurant with city view at dusk"
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>

                {/*content */}

                <div className="order-2 lg:order-1">
                    <p className="text-[15px] font-medium uppercase tracking-[0.10em] text-text">
                        Hotel Design and Project Management
                    </p>

                    {/* heading */}
                    <h2 className="heading-2 text-[46px] mt-3">
                        Design with purpose.
                        <span className="block">Deliver with discipline.</span>
                    </h2>

                    
                    <p className="mt-5 text-[15px] leading-[1.9]">
                        A hotel&apos;s design is a commercial decision as well as a creative one.
                        We help connect the owner&apos;s vision with brand requirements,
                        construction costs, guest experience and the realities of future hotel
                        operations.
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
                        A coordinated project perspective that considers not only what a hotel
                        looks like, but how it will work.
                    </blockquote>
                </div>
            </div>
        </section>
    );
}