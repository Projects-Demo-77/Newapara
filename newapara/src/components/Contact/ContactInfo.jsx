import {contactData} from '@/Data/contactData.js'

export default function ContactInfo() {
    return (
        <div className="lg:pr-16">
            <p className="text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                An informed conversation
            </p>

            {/* heading */}
            <h2 className="heading-2 mt-3">
                Your asset.
                <span className="block">Your ambitions.</span>
            </h2>

            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.9]">
                Tell us where you are today and where you want to go. We&rsquo;ll discuss
                how our integrated expertise can support the next step.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E5E5E5] pt-8 sm:grid-cols-2">

                {/* MAPPING: one block for every office in contactData */}
                {contactData.offices.map((office) => (
                    <div key={office.id}>
                        <h3 className="text-[29px] leading-[1.2]">{office.city}</h3>
                        <p className="mt-3 max-w-[230px] text-[15px] leading-[1.9]">
                            {office.address}
                        </p>
                    </div>
                ))}
            </div>

            {/* General enquiries */}
            <p className="mt-10 text-[15px] font-semibold uppercase tracking-[0.10em] text-text">
                General enquiries
            </p>
            <div className="mt-2 flex flex-col gap-2 text-[15px]">
                <a
                    href={`mailto:${contactData.email}`}
                    className="text-primary duration-300 hover:text-secondary"
                >
                    {contactData.email}
                </a>
                <a
                    href={`tel:${contactData.phoneLink}`}
                    className="text-primary duration-300 hover:text-secondary"
                >
                    {contactData.phone}
                </a>
            </div>
        </div>
    )
}