import Link from 'next/link'

export default function Intro() {
    return (
        <section className="bg-white py-16 lg:pt-24 lg:pb-8">
            <div className="container">
                {/* Heading*/}
                <h2 className="heading-2">
                    Great hospitality assets deserve
                    <span className="block italic">a considered approach.</span>
                </h2>

                {/* Paragraph
                    mt-6 = space below the heading (moved here from the removed div)
                    max-w-[960px] = keeps the lines a readable length */}
                <p className="mt-6 w-full text-[15px] leading-[1.9]">
                    Apara is an integrated, 360-degree hospitality advisory and management group
                    partnering with hotel owners, investors, and developers across Asia-Pacific.
                    Through four interconnected disciplines, Hotel Advisory, Hotel Design &amp;
                    Project Management, Hotel Management, and Hotel Asset Management, we provide
                    end-to-end expertise across every stage of the asset lifecycle. From investment
                    strategy and project development through to operational excellence and
                    long-term asset performance, our holistic approach ensures each property is
                    positioned to maximise value, enhance guest experiences, and achieve
                    sustainable success.
                </p>

                {/* btn-third
                    mt-8 = space above the button */}
                <Link href="/about-us" className="btn-third mt-8 text-[15px] font-semibold">
                    Discover Apara 				
                </Link>
            </div>
        </section>
    );
}