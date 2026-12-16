import {marketsData} from '@/Data/marketsData.js'

export default function Markets() {
    return (
        <section className="bg-white py-16 lg:py-20">
            <div className="container">

                {/* Heading  */}
                <div className="border-b border-[#E5E5E5] pb-10">
                    <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                        Regional Experience
                    </p>
                    <h2 className="heading-2 mt-3">Markets, with context.</h2>
                </div>

                {/* MAPPING 1: one row for every region in marketsData */}
                {marketsData.map((region) => (
                    
                    <div
                        key={region.id}
                        className="grid grid-cols-1 items-start gap-6 border-b border-[#E5E5E5] py-14 lg:grid-cols-2 lg:gap-5"
                    >

                        {/* Left: region title + text */}
                        <div className={region.sticky ? "lg:sticky lg:top-32" : ""}>
                            <h3 className="text-[43px] lg:text-[52px] font-medium leading-[1.2]">{region.title}</h3>
                            <p className="mt-4 max-w-[520px] text-[15px] leading-[1.9]">
                                {region.text}
                            </p>
                        </div>

                        {/* Right: countries (scrolls normally) */}
                        <div className="divide-y divide-[#E5E5E5]">

                            {/* MAPPING 2: one block for every country in this region */}
                            {region.countries.map((country) => (
                                <div key={country.name} className="py-8 first:pt-0 last:pb-0">
                                    
                                    <h4 className="font-body text-[24px] mt-4 font-medium text-primary">
                                        {country.name}
                                    </h4>

                                    {/* Cities */}
                                    <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-6">

                                        {/* MAPPING 3: one item for every city
                                            key has the position too, because some city names repeat */}
                                        {country.cities.map((city, index) => (
                                            <li
                                                key={`${city}-${index}`}
                                                className="border-r border-[#E5E5E5] leading-[1] pr-4 text-[15px] text-primary last:border-r-0"
                                            >
                                                {city}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}