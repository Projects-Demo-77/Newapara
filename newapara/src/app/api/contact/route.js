import {NextResponse} from "next/server"
import {teamEmail, visitorEmail} from "@/components/Contact/emailTemplates.js"

// Read a setting and remove spaces and quotes around it
const env = (name) => (process.env[name] ?? "").trim().replace(/^["']|["']$/g, "")

// Send one email through Resend. Returns true or false.
async function sendEmail({apiKey, from, to, replyTo, subject, html, text}) {
    try {
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({from, to, reply_to: replyTo, subject, html, text}),
        })
        if (!res.ok) {
            console.error("Resend error:", res.status, await res.text())
            return false
        }
        return true
    } catch (error) {
        console.error("Could not reach Resend:", error)
        return false
    }
}

export async function POST(request) {
    let data
    try {
        data = await request.json()
    } catch {
        return NextResponse.json({error: "Invalid request"}, {status: 400})
    }

    // Spam trap filled = a bot. Answer "ok" so it does not try again, but send nothing.
    if (data.website) {
        return NextResponse.json({ok: true})
    }

    // Clean the values (trim spaces, limit the length)
    const clean = (value, max = 2000) => String(value ?? "").trim().slice(0, max)
    const fullName = clean(data.fullName, 120)
    const company = clean(data.company, 120)
    const email = clean(data.email, 200)
    const phone = clean(data.phone, 60)
    const enquiryType = clean(data.enquiryType, 120)
    const location = clean(data.location, 200)
    const message = clean(data.message, 5000)

    // Check the required fields again on the server (the browser check can be skipped)
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!fullName || !company || !emailOk || !enquiryType || !message || data.consent !== true) {
        return NextResponse.json({error: "Please fill in all required fields."}, {status: 400})
    }

    // Read the three settings from .env.local
    const apiKey = env("RESEND_API_KEY")
    const from = env("CONTACT_FROM_EMAIL")
    const to = env("CONTACT_TO_EMAIL")

    if (!apiKey || !from || !to) {
        console.error("Missing settings in .env.local:", {
            RESEND_API_KEY: Boolean(apiKey),
            CONTACT_FROM_EMAIL: Boolean(from),
            CONTACT_TO_EMAIL: Boolean(to),
        })
        return NextResponse.json({error: "Email is not set up."}, {status: 500})
    }

    // A subject must be one line, so remove line breaks
    const safeName = fullName.replace(/[\r\n]+/g, " ")

    // Email 1: to you (the design comes from emailTemplates.js)
    const team = teamEmail({fullName, company, email, phone, enquiryType, location, message})
    const teamSent = await sendEmail({
        apiKey,
        from,
        to,
        replyTo: email, // pressing Reply answers the visitor
        subject: `New enquiry: ${enquiryType} (${safeName})`,
        html: team.html,
        text: team.text,
    })

    // Your email is the important one: if it fails, the form shows an error
    if (!teamSent) {
        return NextResponse.json({error: "Email could not be sent."}, {status: 502})
    }

    // Email 2: thank-you to the visitor (if it fails, the form still shows success)
    const visitor = visitorEmail({fullName, enquiryType, location, message})
    await sendEmail({
        apiKey,
        from,
        to: email,
        replyTo: to, // if the visitor presses Reply, it comes to you
        subject: "Thank you for contacting Apara",
        html: visitor.html,
        text: visitor.text,
    })

    return NextResponse.json({ok: true})
}