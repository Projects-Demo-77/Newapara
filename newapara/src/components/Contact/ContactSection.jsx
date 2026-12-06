import ContactInfo from "./ContactInfo"
import ContactForm from "./ContactForm"

export default function ContactSection() {
    return (
        <section className="bg-white pb-16 lg:pb-24">

            <div className="container grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-0">
                <ContactInfo />
                <ContactForm />
            </div>
        </section>
    )
}