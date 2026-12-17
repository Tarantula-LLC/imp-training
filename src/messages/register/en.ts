import type { RegisterMessages } from "./types";

export const registerEn: RegisterMessages = {
  header: {
    eyebrow: "Online application",
    titleLine1: "Apply for",
    titleLine2: "the CNC course",
    intro:
      "Enter your details and choose your preferred schedule. Email questions to info@imptraining.com.",
  },
  sidebar: {
    contact: {
      label: "Direct contact",
      phoneDisplay: "+383 49 692 127",
      phoneHref: "tel:+38349692127",
    },
    course: {
      label: "Course details",
      price: "600€",
      title: "CNC operation basics",
      paymentNote: "You can pay in instalments. Contact us for payment dates.",
    },
    social: {
      label: "Follow us",
      facebook: "Facebook",
      instagram: "Instagram",
      facebookHref: "https://www.facebook.com/profile.php?id=61555877250200",
      instagramHref: "https://www.instagram.com/imptraining.ks/",
    },
  },
  form: {
    fullName: { label: "First and last name", placeholder: "Enter your name" },
    email: { label: "Email", placeholder: "email@example.com" },
    phone: { label: "Phone number", placeholder: "+383 --- ---" },
    residence: { label: "Residence", placeholder: "City / Address" },
    preferredDate: { label: "Preferred start date", placeholder: "dd.mm.yyyy" },
    learningType: {
      label: "Type of learning",
      options: [
        { value: "intensive", label: "Intensive course" },
        { value: "regular", label: "Standard course" },
      ],
    },
    message: {
      label: "Message (optional)",
      placeholder: "Please enter any requests or questions…",
    },
    submit: "Submit application",
    submitting: "Sending…",
    success:
      "Thank you — your application has been sent. We will contact you soon.",
    error: "Something went wrong. Please try again or call us directly.",
    subject: "New training application — IMP Training",
  },
};
