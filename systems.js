// Edit this list to add, remove or reorder tiles. No build step: save and push to main.
//
// icon:   "bot" | "form" | "billing" | "shield" | "schedule" | "spark" | "globe" | "clinic" | "people" | "app" | "phone" | "card" | "code" | "grid"
// status: "live"     — public, ready to use
//         "internal" — AWS service reachable by IP (may need the clinic network / VPN)
//         "mockup"   — prototype with sample data
//         "soon"     — placeholder, no link yet
// links:  optional quick links shown inside the tile
window.HELIXONA_SYSTEMS = [
  {
    group: "Systems",
    items: [
      {
        name: "Bot administration",
        icon: "bot",
        description: "Queue eClinicalWorks jobs, monitor bot runs and resolve exceptions.",
        url: "http://54.189.175.233:5050/",
        status: "internal",
        tags: ["aws", "ops", "eCW connector"],
        links: [
          { label: "Checks", url: "http://54.189.175.233:5050/checks" },
          { label: "Audit", url: "http://54.189.175.233:5050/audit" },
        ],
      },
      {
        name: "Audit",
        icon: "form",
        description: "Review each bot action in eClinicalWorks and verify what changed.",
        url: "http://54.189.175.233:5050/audit",
        status: "internal",
        tags: ["aws", "ops", "eCW connector"],
      },
      {
        name: "Billing dashboard",
        icon: "billing",
        description: "Track claim revenue, payments and outstanding balances by payer.",
        url: "https://dashboard.helixona.com/",
        status: "live",
        tags: ["finance", "eCW", "dashboard"],
        links: [
          { label: "Source", url: "https://github.com/crpozo/helixona-billing-dashboard" },
        ],
      },
      {
        name: "Checks",
        icon: "shield",
        description: "Test eClinicalWorks access and confirm that notes and appointments load.",
        url: "http://54.189.175.233:5050/checks",
        status: "internal",
        tags: ["aws", "ops", "eCW connector"],
      },
      {
        name: "IV Schedule",
        icon: "schedule",
        description: "View IV prescriptions, expiration dates and remaining doses by patient.",
        url: "https://6tqz7znjtca7toeypbsekqidyy0xjaaz.lambda-url.us-west-2.on.aws/",
        status: "live",
        tags: ["clinical", "iv", "eCW", "schedule", "print"],
        links: [
          { label: "Daily sheet", url: "https://6tqz7znjtca7toeypbsekqidyy0xjaaz.lambda-url.us-west-2.on.aws/day" },
          { label: "Source", url: "https://github.com/crpozo/helixona-ivs-schedule" },
        ],
      },
    ],
  },
  {
    group: "AI",
    items: [
      {
        name: "Helixona AI",
        icon: "spark",
        description: "Ask clinical questions, draft documents and summarize notes with AI.",
        url: "https://ai.helixona.com/",
        status: "live",
        tags: ["ai", "assistant"],
      },
    ],
  },
  {
    group: "Website",
    items: [
      {
        name: "helixona.com",
        icon: "globe",
        description: "Explore patient services, the Complex Chronic Program and contact options.",
        url: "https://helixona.com/",
        status: "live",
        tags: ["public", "website"],
      },
    ],
  },
  {
    group: "Mockups",
    items: [
      {
        name: "Helixona EMR",
        icon: "clinic",
        description: "Walk through sign-in and clinical screens using sample patient records.",
        url: "https://crpozo.github.io/helixona-emr/login.html#/auth-01-signin",
        status: "mockup",
        tags: ["emr", "clinical", "wireframe"],
      },
      {
        name: "Complex Chronic Program",
        icon: "people",
        description: "Try patient intake, surveys, booking and payments with sample data.",
        url: "https://crpozo.github.io/Helixona-Complex-Chronic-Program/",
        status: "mockup",
        tags: ["patient", "staff", "mockup"],
        links: [
          { label: "All screens", url: "https://crpozo.github.io/Helixona-Complex-Chronic-Program/#/screens" },
          { label: "Patient", url: "https://crpozo.github.io/Helixona-Complex-Chronic-Program/#/patient/home" },
          { label: "Staff", url: "https://crpozo.github.io/Helixona-Complex-Chronic-Program/#/staff/intake-review" },
        ],
      },
    ],
  },
];
