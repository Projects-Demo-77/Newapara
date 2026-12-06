import Link from 'next/link'
import Image from 'next/image'
import {bannerData} from '@/Data/bannerData.js'

export default function NewBanner() {
    return (

        <section className="relative flex min-h-[650px] items-center overflow-hidden bg-primary">

            {/* Background slideshow */}
            <div className="absolute inset-0 isolate">

                {/* MAPPING */}
                {bannerData.map((slide, i) => (
                    <div key={slide.image} className="banner-item absolute inset-0">
                        <Image
                            src={slide.image}
                            alt={slide.alt}
                            fill
                            sizes="100vw"
                            {...(i === 0 ? {preload: true} : {loading: "eager"})}
                            className="object-cover"
                        />
                    </div>
                ))}
            </div>

            {/* Overlay*/}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,17,0.64),rgba(17,17,17,0.25)_70%),linear-gradient(0deg,rgba(17,17,17,0.48),transparent_35%)]"></div>

            <div className="container relative z-10 py-20">

                {/* Small label on top */}
                <p className="text-[15px] font-semibold uppercase tracking-[0.15em] text-white">
                    An ownership mindset. An integrated perspective.
                </p>

                {/* Heading */}
                <h1 className="mt-5 text-[46px] text-white md:text-[64px] lg:text-[82px]">
                    Unlocking Potential
                    <span className="block italic">for Exceptional Results.</span>
                </h1>

                {/* Paragraph*/}
                <p className="mt-6 max-w-[490px] text-[17px] tracking-[0.07em] text-white">
                    From investment strategy to hotel operations.
                    <br />
                    One integrated platform. An ownership perspective.
                </p>

                {/* Buttons*/}
                <div className="mt-8 flex flex-wrap items-center gap-8">
                    {/*btn-secondary*/}
                    <Link href="/services" className="btn-secondary">
                        Explore Our Services
                    </Link>

                    {/*btn-third */}
                    <Link
                        href="/about-us"
                        className="btn-third text-white border-white hover:border-secondary hover:text-secondary"
                    >
                        Discover Apara
                    </Link>
                </div>
            </div>
        </section>
    );
}