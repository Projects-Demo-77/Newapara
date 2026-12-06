export default function TeamIntro() {
    return (
        <section className="bg-white py-16 lg:py-20">
            {/* container = our CSS (1280px, centered) */}
            <div className="container">

                {/* small label */}
                <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                    Our Team
                </p>

                {/* heading */}
                <h1 className="heading-1 mt-3">
                    Different disciplines.
                    <span className="block italic">A shared perspective.</span>
                </h1>

                
                <p className="mt-6 max-w-[580px] text-[15px] leading-[1.9]">
                    Commercial, operational, advisory and technical expertise, brought together
                    around the objectives of ownership.
                </p>
            </div>
        </section>
    );
}