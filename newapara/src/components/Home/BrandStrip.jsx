import Image from 'next/image'

// Logo list: add or remove a brand here only
// logo = path from the public folder (no import, no "public" in the path)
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

// Three points under the carousel
const points = [
    {title: "Owner focused", text: "Your objectives. Our perspective."},
    {title: "Commercially grounded", text: "From strategy to performance."},
    {title: "Integrated expertise", text: "Across the hotel asset lifecycle."},
]

export default function BrandStrip() {
    return (
        <section className="bg-white pt-8">

            {/* Title*/}
            <div className="container">

                <p className="text-[14px] font-semibold uppercase tracking-[0.10em] text-secondary">
                    Relationships built on experience
                </p>
                {/* <h2 className="mt-2 font-body text-[16px] tracking-[0.06em] font-medium text-primary">
                    Experience across leading hotel brands.
                </h2> */}
            </div>

            {/* Carousel group */}
            <div className="group mt-8 pb-8 overflow-hidden border-b border-gray-200">
                {/* Track */}
                <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                    {/* Logos */}
                    {[...brands, ...brands].map((brand, index) => (
                        // width/height = real size of the logo files (they all have the same shape)
                        // sizes="180px" = logo is shown at 180px, so Next.js does not download a bigger file
                        // loading="eager" = logos are small, and this stops them from popping in while they move
                        <Image
                            key={index}
                            src={brand.logo}
                            alt={brand.name}
                            width={800}
                            height={350}
                            sizes="180px"
                            loading="eager"
                            // hide the copy from screen readers
                            aria-hidden={index >= brands.length}
                            className="mx-8 h-auto w-[180px] shrink-0 object-contain"
                        />
                    ))}
                </div>
            </div>           
        </section>
    );
}