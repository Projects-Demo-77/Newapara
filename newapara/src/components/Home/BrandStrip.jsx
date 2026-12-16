import Image from 'next/image'

// Logo list
const brands = [
    {name: "Le Meridien", logo: "/home/le-m-ridien.webp"},
    {name: "Autograph Collection", logo: "/home/autograph-collection.webp"},
    {name: "Courtyard by Marriott", logo: "/home/courtyard-by-marriott.webp"},
    {name: "Four Points by Sheraton", logo: "/home/four-points-by-sheraton.webp"},
    {name: "Park Hyatt", logo: "/home/park-hyatt.webp"},
    {name: "Hyatt Regency", logo: "/home/hyatt-regency.webp"},
    {name: "Waldorf Astoria", logo: "/home/waldorf-astoria.webp"},
    {name: "JW Marriott", logo: "/home/jw-marriott.webp"},
    {name: "Westin", logo: "/home/westin.webp"},
    {name: "The Ritz-Carlton", logo: "/home/the-ritz-carlton.webp"},
]

export default function BrandStrip() {
    return (
        <section className="bg-white pt-10">

            {/* Title*/}
            <div className="container">

                <p className="text-[14px] font-semibold uppercase tracking-[0.10em] text-secondary">
                    Relationships built on experience
                </p>
            </div>

            {/* Carousel group */}
            <div className="group mt-10 pb-10 overflow-hidden">
                {/* Track */}
                <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                    {/* Logos */}
                    {[...brands, ...brands].map((brand, index) => (
                        // width/height = real size of the logo files
                        <Image
                            key={index}
                            src={brand.logo}
                            alt={brand.name}
                            width={800}
                            height={350}
                            sizes="180px"
                            loading="eager"
                            aria-hidden={index >= brands.length}
                            className="mx-8 h-auto w-[180px] shrink-0 object-contain"
                        />
                    ))}
                </div>
            </div>           
        </section>
    );
}