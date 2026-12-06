import Link from 'next/link'

export default function People() {
    return (
        <section className="bg-[#f7f7f7] py-16 lg:py-24">

            <div className="container grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16">

                {/* Column 1: label + heading together */}
                <div>
                    <p className="text-[15px] font-medium uppercase tracking-[0.10em] text-text">
                        Our People, Your Perspective
                    </p>

                    <h2 className="heading-3 mt-4">
                        Commercial thinkers.
                        <span className="block">Hospitality practitioners.</span>
                    </h2>
                </div>

                {/* Column 2: text + button */}
                <div>
                    <p className="text-[15px] leading-[1.9]">
                        Apara brings together investment acumen, operational expertise, 
                        brand strategy, and design excellence through a multidisciplinary 
                        team with extensive experience across every stage of the hospitality 
                        asset lifecycle.
                    </p>

                    {/* btn-third */}
                    <Link href="/our-team" className="btn-third mt-6 font-semibold">
                        Meet Our Team
                    </Link>
                </div>
            </div>
        </section>
    );
}