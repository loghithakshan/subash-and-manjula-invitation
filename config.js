/**
 * Velvet Promise — Wedding Reception Invitation Configuration
 * Customized for Subash Chandra Bose & Manjula
 */
window.INVITATION_CONFIG = {
  meta: {
    pageTitle: "Subash Chandra Bose & Manjula — Reception Invitation",
    description: "You're invited to the reception of Subash Chandra Bose & Manjula on Tuesday, 9 February 2027 at Sathya Mahal A/C, Chennai."
  },

  cover: {
    introLine: "You're invited to the reception of",
    coupleNames: "Subash & Manjula",
    monogram: "S & M",
    clickPrompt: "CLICK TO OPEN"
  },

  hero: {
    firstName: "SUBASH CHANDRA BOSE",
    secondName: "MANJULA",
    ampersand: "&",
    dateDisplay: "9 FEBRUARY 2027"
  },

  welcome: {
    heading: "Welcome",
    paragraphs: [
      "With hearts full of happiness and gratitude, we invite you to share in our joy and grace the auspicious occasion of the reception of Subash Chandra Bose & Manjula.",
      "Your blessings and presence are highly valued as we celebrate this special milestone."
    ],
    joinUsScript: "Join us",
    dateText: "TUESDAY, FEBRUARY 9, 2027",
    eventLabel: "RECEPTION",
    startsAtLabel: "STARTS AT",
    timeText: "6:00 PM ONWARDS"
  },

  portraits: {
    primaryImage: "assets/couple-1.jpg",
    primaryAlt: "Subash Chandra Bose and Manjula",
    closingImage: "assets/couple-2.jpg",
    closingAlt: "Subash Chandra Bose and Manjula smiling together"
  },

  countdown: {
    heading: "The Celebration Begins",
    targetIso: "2027-02-09T18:00:00+05:30",
    labels: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds"
    }
  },

  venue: {
    heading: "The Venue",
    name: "SATHYA MAHAL A/C",
    address: "Opposite to Tata Communications, West Balaji Nagar, Kallikuppam, Ambattur, Chennai - 600053",
    image: "assets/venue-hall.jpg",
    imageAlt: "Sathya Mahal A/C Reception Hall",
    mapButtonLabel: "Google Maps",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sathya+Mahal+A%2FC+Opposite+to+Tata+Communications+West+Balaji+Nagar+Kallikuppam+Ambattur+Chennai+600053"
  },

  details: {
    heading: "The Details",
    stay: {
      enabled: true,
      title: "RECEPTION TIMING",
      description: "Doors open at 6:00 PM • Dinner & celebrations follow",
      buttonLabel: "Add to Calendar",
      bookingUrl: "#add-to-calendar",
      isCalendarDownload: true,
      calendarEvent: {
        title: "Reception of Subash Chandra Bose & Manjula",
        startUtc: "20270209T123000Z",
        endUtc: "20270209T163000Z",
        location: "Sathya Mahal A/C, Opposite to Tata Communications, West Balaji Nagar, Kallikuppam, Ambattur, Chennai - 600053",
        description: "Wedding Reception of Subash Chandra Bose & Manjula starting 6:00 PM IST."
      }
    },
    faq: {
      enabled: true,
      title: "FAQ",
      items: [
        {
          question: "Is there parking at the venue?",
          answer: "Yes, convenient parking is available at Sathya Mahal A/C."
        },
        {
          question: "Are families & children welcome?",
          answer: "Yes, we would love to celebrate with your whole family!"
        }
      ]
    },
    gifts: {
      enabled: true,
      overline: "A LITTLE SOMETHING",
      scriptWord: "Extra",
      paragraphs: [
        "Your blessings and presence at our reception are the greatest gift we could ask for.",
        "We look forward to celebrating this joyful evening surrounded by our loved ones."
      ],
      buttonLabel: "",
      registryUrl: ""
    }
  },

  dressCode: {
    heading: "Dress Code",
    tagline: "FESTIVE • ELEGANT • TIMELESS",
    swatches: [
      { hex: "#EDE0CC", name: "Ivory Silk" },
      { hex: "#D8C49D", name: "Champagne Gold" },
      { hex: "#C97A8E", name: "Rose Pink" },
      { hex: "#4B266D", name: "Royal Plum" },
      { hex: "#1E5B70", name: "Peacock Blue" },
      { hex: "#380618", name: "Velvet Burgundy" }
    ],
    instructions: [
      "Traditional Silk Sarees, Kurtas, or Formal Evening Attire"
    ]
  },

  rsvp: {
    medallionLabel: "RSVP",
    cardHeading: "Confirm Your Attendance",
    cardDescription: "To help us plan a celebration full of joy, please confirm your attendance.",
    cardPrompt: "Click to open",
    modalTitle: "Confirm Your Attendance",
    deadlineText: "Kindly RSVP by January 25, 2027",
    submitLabel: "Submit",
    savingLabel: "Saving...",
    successMessage: "Thank you! Your RSVP and warm wishes for Subash & Manjula have been saved.",
    // Paste your deployed Google Apps Script Web App URL (ending in /exec) below:
    googleSheetWebhookUrl: "https://script.google.com/macros/s/AKfycbyu2rS6Op1X5liHFcH7Ik4sh8m4qHXAu36SBdMl4pH00_656WSeuioKihS-FogIIR0hoQ/exec",
    // Passcode to view the private /responses.html guest list dashboard:
    responsesPasscode: "2027",
    webhookUrl: "",
    fields: {
      nameLabel: "Your Name",
      namePlaceholder: "Full Name",
      phoneLabel: "Your Mobile / WhatsApp Number",
      phonePlaceholder: "e.g. +91 98765 43210",
      attendingLabel: "Will you be attending?",
      attendingOptions: [
        "Accept with pleasure",
        "Decline with regret"
      ],
      guestsLabel: "Number of Guests Attending",
      guestsPlaceholder: "e.g. 2",
      hotelEnabled: false,
      hotelLabel: "Will you be staying overnight at the Hotel?",
      hotelOptions: ["Yes", "No"],
      notesEnabled: true,
      notesLabel: "Blessings / Message for the Couple",
      notesPlaceholder: "Share your warm wishes..."
    }
  },

  finale: {
    heading: "With Love & Gratitude",
    message: "Thank you for blessing us with your presence, love, and prayers as we celebrate this joyful milestone together.",
    monogram: "S & M",
    lockupNames: "SUBASH CHANDRA BOSE & MANJULA",
    lockupDate: "9 FEBRUARY 2027",
    shareLabel: "Share Invitation",
    topLabel: "Back to Top",
    copiedToast: "Invitation link copied!"
  },

  music: {
    enabled: true,
    src: "assets/bgm-metro-proposal.m4a"
  }
};
