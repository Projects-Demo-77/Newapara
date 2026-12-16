export default function WhoWeAre() {
    return (
        <section className="bg-[#f7f7f7] py-16 lg:py-20">
            <div className="container grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">

                {/* Left: label + heading */}
                <div>
                    <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                        Who We Are
                    </p>

                    {/* heading */}
                    <h2 className="heading-2 mt-3 w-full">
                        Advisors. Operators. Value Creators.
                    </h2>
                </div>

                {/* Right: two paragraphs */}
                <div className="flex w-full flex-col gap-4">
                    <p className="text-[15px] leading-[1.9]">
                        Apara was founded as a specialist hospitality advisory firm focusing on operator 
                        selection and asset management. Working alongside hotel owners, investors, and 
                        developers, we identified the right brand and operating partners for each asset 
                        while providing the strategic oversight needed to maximise performance and enhance 
                        long-term value. Our approach combined commercial insight, market intelligence, and 
                        data-driven analysis, ensuring decisions aligned with ownership objectives and each 
                        property’s unique positioning.
                    </p>

                    <p className="text-[15px] leading-[1.9]">
                        As the needs of our clients evolved, we expanded our expertise into Design Management, 
                        Project Management, and Hotel Management Services, providing integrated support across every 
                        stage of the hospitality asset lifecycle, from concept and development through to operation and 
                        ongoing optimisation. Today, this multidisciplinary experience enables us to align strategy, design, 
                        development, operations, and commercial performance within a single management framework. By considering 
                        the interrelationship between each of these disciplines, we create hospitality assets that deliver outstanding 
                        guest experiences, operational efficiency, and sustainable long-term value for owners and investors.

                    </p>
                </div>
            </div>
        </section>
    );
}