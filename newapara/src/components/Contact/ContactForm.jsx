'use client'

import {useState} from 'react'
import Link from 'next/link'
import {contactData} from '@/Data/contactData.js'

// Same look for every field: written once here, used everywhere
const fieldClass =
    "mt-2 w-full border border-gray-300 bg-[#f7f7f7] px-3 py-3 text-[15px] text-primary placeholder:text-text/70 focus:border-secondary focus:outline-none"
const labelClass = "block text-[15px] font-semibold text-primary"

const emptyForm = {
    fullName: "",
    company: "",
    email: "",
    phone: "",
    enquiryType: "",
    location: "",
    message: "",
    consent: false,
    website: "", // hidden spam trap: real people never fill it
}

export default function ContactForm() {
    const [form, setForm] = useState(emptyForm)
    // status: idle | sending | success | error
    const [status, setStatus] = useState("idle")

    // One handler for every field: uses the field "name" to update the right value
    const handleChange = (e) => {
        const {name, value, type, checked} = e.target
        setForm((prev) => ({...prev, [name]: type === "checkbox" ? checked : value}))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus("sending")
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(form),
            })
            if (!res.ok) throw new Error("Request failed")
            setForm(emptyForm)
            setStatus("success")
        } catch {
            setStatus("error")
        }
    }

    return (
        // lg:border-l = the vertical line, lg:pl-16 = space after it
        <div className="lg:border-l lg:border-[#E5E5E5] lg:pl-16">
            <h2 className="text-[34px] font-medium leading-[1.2]">Tell us about your asset</h2>

            <form onSubmit={handleSubmit} className="mt-6">

                <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">

                    {/* MAPPING: one field for every item in formFields */}
                    {contactData.formFields.map((field) => (
                        <div key={field.name}>
                            <label htmlFor={field.name} className={labelClass}>
                                {field.label}
                                {field.required && " *"}
                            </label>
                            <input
                                id={field.name}
                                name={field.name}
                                type={field.type}
                                value={form[field.name]}
                                onChange={handleChange}
                                placeholder={field.placeholder}
                                required={field.required}
                                className={fieldClass}
                            />
                        </div>
                    ))}
                </div>

                {/* Enquiry type dropdown */}
                <div className="mt-6">
                    <label htmlFor="enquiryType" className={labelClass}>
                        Enquiry type *
                    </label>
                    <div className="relative">
                        <select
                            id="enquiryType"
                            name="enquiryType"
                            value={form.enquiryType}
                            onChange={handleChange}
                            required
                            className={`${fieldClass} appearance-none pr-9`}
                        >
                            <option value="">Select an enquiry type</option>
                            {/* MAPPING: one option for every enquiry type */}
                            {contactData.enquiryTypes.map((type) => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                        <svg
                            className="pointer-events-none absolute right-3 top-1/2 mt-1 h-3 w-3 -translate-y-1/2 text-text"
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            aria-hidden="true"
                        >
                            <path d="M2 4.5 6 8.5 10 4.5" />
                        </svg>
                    </div>
                </div>

                {/* Location (optional) */}
                <div className="mt-6">
                    <label htmlFor="location" className={labelClass}>
                        Property or project location (optional)
                    </label>
                    <input
                        id="location"
                        name="location"
                        type="text"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="City, country or destination"
                        className={fieldClass}
                    />
                </div>

                {/* Message */}
                <div className="mt-6">
                    <label htmlFor="message" className={labelClass}>
                        How can we help? *
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Comments"
                        required
                        rows={7}
                        className={`${fieldClass} resize-y`}
                    />
                </div>

                {/* Spam trap: hidden from people, bots fill it, and the server ignores those messages */}
                <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={handleChange}
                    />
                </div>

                {/* Consent checkbox */}
                <div className="mt-6 flex items-start gap-3">
                    <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={handleChange}
                        required
                        className="mt-[3px] h-3 w-3 shrink-0 accent-primary"
                    />
                    <label htmlFor="consent" className="text-[13px] leading-[1.7] text-text">
                        I agree to share these details with Apara to respond to my enquiry.
                        I have read the draft{" "}
                        <Link href="/privacy-notice" className="underline duration-300 hover:text-secondary">
                            Privacy Notice
                        </Link>
                        . *
                    </label>
                </div>

                {/* btn-primary */}
                <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary mt-6 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {status === "sending" ? "Sending..." : "Submit Enquiry"}
                </button>

                {/* Result message: read out by screen readers when it changes */}
                <p className="mt-4 text-[11px]" aria-live="polite">
                    {status === "success" && "Thank you. Your enquiry has been sent, and we will be in touch soon."}
                    {status === "error" && "Sorry, something went wrong. Please try again, or email us directly."}
                </p>
            </form>
        </div>
    )
}