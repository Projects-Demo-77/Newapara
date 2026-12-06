import Image from 'next/image'

export default function DestinationsContext() {
    return (

        <section className="relative flex min-h-[420px] items-center overflow-hidden">

            {/* Background image */}
            <Image
                src="/destination/regional-perspective.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
            />

        
            <div className="absolute inset-0 bg-primary/40"></div>

            {/* Content */}
            <div className="container relative z-10 py-20">

                {/* small label */}
                <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-white">
                    Context before decisions
                </p>

                {/* heading */}
                <h2 className="heading-2 mt-5 text-white text-[62px]">
                    The market matters.
                    <span className="block italic">So does the asset.</span>
                </h2>
            </div>
        </section>
    );
}