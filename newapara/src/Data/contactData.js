export const contactData = {
    offices: [
        {
            id: 1,
            city: "Singapore",
            address: "#37-01, UOB Plaza 1, 80 Raffles Place, Singapore 048624",
        },
        {
            id: 2,
            city: "Hong Kong",
            address: "701, 7/F, Far East Consortium Building, 113–125 Des Voeux Road Central, Hong Kong",
        },
    ],
    email: "info@aparahoteladvisers.com",
    phone: "+65 6221 6211",
    phoneLink: "+6562216211",

    // The four small fields at the top of the form
    formFields: [
        {name: "fullName", label: "Full name", placeholder: "Full name", type: "text", required: true},
        {name: "company", label: "Company", placeholder: "Company", type: "text", required: true},
        {name: "email", label: "Business email", placeholder: "Business email", type: "email", required: true},
        {name: "phone", label: "Telephone (optional)", placeholder: "Telephone", type: "tel", required: false},
    ],

    // Options of the "Enquiry type" dropdown 
    enquiryTypes: [
        "Hotel Advisory",
        "Hotel Design and Project Management",
        "Hotel Management",
        "Hotel Asset Management",
        "General enquiry",
    ],
}