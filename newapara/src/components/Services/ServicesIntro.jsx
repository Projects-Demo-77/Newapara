export default function ServicesIntro() {
    return (
        <section className="bg-white py-10 lg:py-16">
            {/* container */}
            <div className="container">

                {/* small label */}
                <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                    Our Services
                </p>

                <h1 className="heading-1 mt-3">
                    Strategic insight.
                    <span className="block italic">Operational expertise.</span>
                </h1>

                {/* max-w-[520px] = keeps the 2 lines like the design */}
                <p className="mt-6 max-w-[550px] text-[15px] leading-[1.9]">
                    Four connected disciplines. A single ownership perspective. Support across
                    the lifecycle of your hospitality investment.
                </p>
            </div>
        </section>
    );
}