import Link from 'next/link'

export default function Intro() {
    return (
        <section className="bg-[#f7f7f7] py-16 lg:pt-22 lg:pb-23">
            <div className="container">
                {/* Heading*/}
                <h2 className="heading-2">
                    Great hospitality assets deserve
                    <span className="block italic">a considered approach.</span>
                </h2>

                {/* Paragraph */}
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

                {/* btn-third */}
                <Link href="/about-us" className="btn-third mt-8 text-[15px] font-semibold">
                    Discover Apara 				
                </Link>
            </div>
        </section>
    );
}