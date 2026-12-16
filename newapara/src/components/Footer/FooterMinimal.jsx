import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-white pt-25 border-t border-[#E5E5E5]">

            <div className="container grid grid-cols-1 gap-10 lg:grid-cols-[0.53fr_1fr] lg:gap-0">

                {/* Column 1: LinkedIn */}
                <div>
                    <h3 className="font-body mb-3 text-[20px] tracking-[0.10em] font-semibold text-primary">
                        LinkedIn
                    </h3>

                    <a
                        href="https://www.linkedin.com/company/apara-hotel-advisers/home/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Apara on LinkedIn"
                        className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-text duration-300 hover:bg-secondary"
                    >
                        <span aria-hidden="true" className="font-body text-[24px] font-bold leading-none text-white">
                            in
                        </span>
                    </a>
                </div>

                {/* Column 2: contact */}
                <div>
                    <h3 className="font-body text-[19px] font-semibold uppercase tracking-[0.10em] text-primary">
                        Connect With Us
                    </h3>

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[0.72fr_1fr_1fr] md:gap-0">

                        {/* Singapore */}
                        <div className="py-0 border-b border-[#E5E5E5] pb-6 md:border-b-0 md:pb-0">
                            <p className="text-[16px] font-medium text-primary">Singapore</p>
                            {/* tel: link - phone number */}
                            <a href="tel:+6562216211" className="mt-2 block text-[15px] font-medium text-text duration-300 hover:text-secondary">
                                +65 6221 6211
                            </a>
                        </div>

                        {/* Hong Kong */}
                        <div className="py-0 border-b border-[#E5E5E5] pb-6 md:border-b-0 md:border-l md:pb-0 md:pl-10 lg:pl-17">
                            <p className="text-[16px] font-medium text-primary">Hong Kong</p>
                            <a href="tel:+85234262681" className="mt-2 block text-[15px] font-medium text-text duration-300 hover:text-secondary">
                                +852 3426 2681
                            </a>
                        </div>

                        {/* Email */}
                        <div className="py-0 md:border-l md:border-[#E5E5E5] md:pl-10 lg:pl-17">
                            <p className="text-[16px] font-medium text-primary">Email</p>
                            {/* mailto: link = opens email app */}
                            <a
                                href="mailto:info@aparahoteladvisers.com"
                                className="mt-2 block text-[15px] font-medium text-text duration-300 hover:text-secondary"
                            >
                                info@aparahoteladvisers.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="container mt-14">
                <div className="flex flex-col items-center gap-3 border-t border-gray-200 py-6 text-[14px] text-text lg:flex-row lg:justify-between">
                    <p>© 2026 Apara</p>
                    <p>Review preview · Final approvals pending</p>
                    {/* <Link href="/privacy-notice" className="duration-300 hover:text-secondary">
                        Privacy Notice
                    </Link> */}
                </div>
            </div>
        </footer>
    );
}