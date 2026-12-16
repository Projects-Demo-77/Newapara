import Image from 'next/image'

export default function AboutIntro() {
    return (
        <section className="bg-white py-16 lg:py-20">
            <div className="container">

                {/* small label */}
                <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                    About Apara
                </p>

                {/* heading */}
                <h1 className="heading-1 mt-3">
                    An ownership mindset.
                    <span className="block italic">An integrated perspective.</span>
                </h1>

                {/* Image */}
                <div className="relative mt-14 aspect-[1280/420] overflow-hidden">
                    <Image
                        src="/about/About-apara.webp"
                        alt="Apara hotel suite interior"
                        fill
                        sizes="(min-width: 1280px) 1240px, 100vw"
                        preload
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}