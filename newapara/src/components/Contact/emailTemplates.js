import {contactData} from "@/Data/contactData.js"

// IMPORTANT: everything typed in the form is escaped before it goes into the HTML email,
// so nobody can inject code or links into your email
const esc = (value) =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")

// Keeps the line breaks of the message
const withBreaks = (value) => esc(value).replace(/\r?\n/g, "<br>")

// Brand colours (email apps do not read your Tailwind theme, so they are written here)
const DARK = "#111111"
const GOLD = "#977947"
const GREY = "#f7f7f7"
const LINE = "#e5e5e5"
const TEXT = "#5e5e5e"

// One row of the table: label on the left, value on the right
const row = (label, valueHtml) => `
    <tr>
        <td style="padding:12px 16px;width:34%;background:${GREY};border-bottom:1px solid ${LINE};font:600 12px Arial,sans-serif;color:${DARK};vertical-align:top;">${label}</td>
        <td style="padding:12px 16px;border-bottom:1px solid ${LINE};font:14px/1.6 Arial,sans-serif;color:${TEXT};vertical-align:top;">${valueHtml}</td>
    </tr>`

// The outer frame shared by both emails (dark header, body, footer)
const layout = ({label, title, body}) => `
<!doctype html>
<html>
<body style="margin:0;padding:24px 12px;background:${GREY};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid ${LINE};">
        <tr>
            <td style="padding:28px 24px;background:${DARK};">
                <div style="font:600 10px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${GOLD};">${label}</div>
                <div style="margin-top:8px;font:26px/1.2 Georgia,serif;color:#ffffff;">${title}</div>
            </td>
        </tr>
        <tr><td style="padding:24px;">${body}</td></tr>
        <tr>
            <td style="padding:16px 24px;border-top:1px solid ${LINE};font:11px/1.6 Arial,sans-serif;color:${TEXT};">
                Apara Hotel Advisers &middot; ${esc(contactData.email)} &middot; ${esc(contactData.phone)}
            </td>
        </tr>
    </table>
</body>
</html>`

// ---------- Email 1: to you (table design) ----------
// Returns {html, text}
export function teamEmail({fullName, company, email, phone, enquiryType, location, message}) {
    const html = layout({
        label: "Website enquiry",
        title: "New enquiry received",
        body: `
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${LINE};border-bottom:0;">
                ${row("Full name", esc(fullName))}
                ${row("Company", esc(company))}
                ${row("Business email", `<a href="mailto:${esc(email)}" style="color:${GOLD};text-decoration:none;">${esc(email)}</a>`)}
                ${row("Telephone", phone ? `<a href="tel:${esc(phone)}" style="color:${GOLD};text-decoration:none;">${esc(phone)}</a>` : "-")}
                ${row("Enquiry type", esc(enquiryType))}
                ${row("Location", location ? esc(location) : "-")}
                ${row("Message", withBreaks(message))}
            </table>
            <p style="margin:16px 0 0;font:12px/1.6 Arial,sans-serif;color:${TEXT};">Press Reply to answer ${esc(fullName)} directly.</p>`,
    })

    // Plain text version: shown by email apps that cannot show HTML
    const text = [
        `Name: ${fullName}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Telephone: ${phone || "-"}`,
        `Enquiry type: ${enquiryType}`,
        `Location: ${location || "-"}`,
        "",
        message,
    ].join("\n")

    return {html, text}
}

// ---------- Email 2: thank-you message to the visitor ----------
// Returns {html, text}
export function visitorEmail({fullName, enquiryType, location, message}) {
    const html = layout({
        label: "Apara Hotel Advisers",
        title: "Thank you for getting in touch",
        body: `
            <p style="margin:0 0 16px;font:14px/1.7 Arial,sans-serif;color:${TEXT};">Dear ${esc(fullName)},</p>
            <p style="margin:0 0 20px;font:14px/1.7 Arial,sans-serif;color:${TEXT};">
                Thank you for filling in our form. Our team will reach out to you shortly.
                Here is a copy of what you sent us:
            </p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${LINE};border-bottom:0;">
                ${row("Enquiry type", esc(enquiryType))}
                ${row("Location", location ? esc(location) : "-")}
                ${row("Your message", withBreaks(message))}
            </table>
            <p style="margin:20px 0 0;font:14px/1.7 Arial,sans-serif;color:${TEXT};">
                Kind regards,<br>The Apara team
            </p>`,
    })

    const text = [
        `Dear ${fullName},`,
        "",
        "Thank you for filling in our form. Our team will reach out to you shortly.",
        "",
        `Enquiry type: ${enquiryType}`,
        `Location: ${location || "-"}`,
        "",
        message,
        "",
        "Kind regards,",
        "The Apara team",
    ].join("\n")

    return {html, text}
}