// ===========================================================================
//  EDIT THIS FILE ONLY. Save it, push to GitHub, and Vercel redeploys.
//  - Delete any block you don't need. An empty list [] hides that whole section.
//  - To add an entry, copy one { ... } block, paste it after a comma, and edit it.
//  - Keep the quotes "" around text and the commas between items.
//  - Anything still in [square brackets] is waiting for your details.
//
//  ATTACHING CERTIFICATES, AWARDS, AND LETTERS
//  1. Make a folder named "files" next to index.html and save your PDFs or images in it.
//  2. In any project, achievement, experience, or certification, add the file to "links":
//       links: [{ label: "View certificate", url: "files/my-certificate.pdf" }]
//  3. For certifications you can also set  image: "files/my-certificate.jpg"  to show
//     a small preview that opens the full image.
//  Everything in the folder is public on the web, so blur ID numbers and home addresses first.
//  Use short file names with no spaces (my-certificate.pdf) and keep images under about 1 MB.
// ===========================================================================
const PROFILE = {
  name: "Christian Agustin",
  title: "Computer Engineering Student · Embedded Systems & Technical Writing",
  location: "Davao City, Philippines",
  summary: "I’m a Computer Engineering student who builds ESP32 displays and small robots, then writes up how they work. I’m looking for an OJT or entry-level role in embedded systems or technical writing.",
  email: "christian.agustin@hcdc.edu.ph",
  qrSubtitle: "BS Computer Engineering · HCDC",     // second line on the QR card. Empty hides it.
  qrTagline: "embedded · HMI · technical writing",  // small third line on the QR card. Empty hides it.
  photo: "photo.jpg",   // when you have it: "photo.jpg" (save the image next to index.html). Empty shows your initials.
  resume: "",  // when you have it: "resume.pdf" (save the file next to index.html). Empty hides the button.
  siteUrl: "https://appraisal-portfolio.vercel.app", // after Vercel gives you your address, e.g. "https://christian-agustin.vercel.app". Empty = the address the page is opened on.

  links: [
    { label: "GitHub", url: "https://github.com/mia-uy" },
  ],

  projects: [
    {
      name: "JSON formatted dashboard",
      tech: "ESP32, CrowPanel 5.0\" HMI display, JSON",
      description: "An HMI dashboard on the CrowPanel 5.0\" ESP32 touchscreen that displays data parsed from JSON, with firmware and a written build guide.",
      image: "JSON.jpg", // e.g. "files/project-photo.jpg" shows a picture that opens full size
      links: [], // add the blog link once the post is published, e.g. [{ label: "Read the guide", url: "https://..." }]
    },
    {
      name: "Formatted dashboard with external UART messaging",
      tech: "ESP32, CrowPanel HMI display, UART",
      description: "A formatted dashboard on a CrowPanel ESP32 display that receives messages from an external device over UART, with firmware and a written build guide.",
      image: "dashboard with external UART messaging.jpg", // e.g. "files/project-photo.jpg" shows a picture that opens full size
      links: [], // e.g. [{ label: "Read the guide", url: "https://..." }]
    },
    {
      name: "Ultrasonic radar system",
      tech: "ESP32, CrowPanel 3.5\" HMI display, ultrasonic sensor",
      description: "Shows ultrasonic distance readings as a radar display on the CrowPanel ESP32 3.5\" screen, with firmware and a written build guide.",
      image: "ultrasonic.jpg", // e.g. "files/project-photo.jpg" shows a picture that opens full size
      links: [],
    },
    {
      name: "Color-detecting robotic arm",
      tech: "Arduino Uno, servos, color sensor",
      description: "A servo-driven robotic arm that reacts to the colors read by a color sensor.",
      image: "Color-detecting.jpg", // e.g. "files/project-photo.jpg" shows a picture that opens full size
      links: [],
    },
    {

       },
    {
      name: "Line follower and obstacle avoidance robotic car",
      tech: "",
      description: "A robotic car that follows a line and avoids obstacles on its path.",
      image: "line follower.jpg", // e.g. "files/robot-car.jpg" shows a picture that opens full size
      links: [],

      },
    {
      name: "VineGuard",
      tech: "Edge AI, capstone thesis",
      description: "An edge-AI system that predicts fungal disease in vineyards.",
      image: "", // e.g. "files/project-photo.jpg" shows a picture that opens full size
      links: [],
    },
  ],

  achievements: [
    {
      title: "Wrote ESP32 HMI build guides for CreateLabz",
      date: "2026",
      detail: "Wrote step-by-step guides with working firmware for CrowPanel display projects, drafted and edited in the CreateLabz publishing workflow.",
      links: [], // e.g. [{ label: "Read the guides", url: "https://..." }]
    },
    {
      title: "VineGuard capstone thesis",
      date: "In progress",
      detail: "Designing an edge-AI system that predicts fungal disease in vineyards.",
      links: [],
    },
  ],

  experience: [
    {
      role: "Technical Blog Writer, Embedded Systems",
      org: "CreateLabz",
      dates: "[Month Year] to Present",
      points: [
        "Write technical blog posts that document ESP32-based HMI display projects and publish them on Shopify.",
        "Provide the firmware alongside each guide.",
        "[Add a result, such as readers reached or projects documented.]",
      ],
      links: [], // e.g. [{ label: "Certificate of employment", url: "files/employment.pdf" }]
    },
    {
      role: "Secretary",
      org: "Association of Computer Engineering Students (ACES), Holy Cross of Davao College",
      dates: "2024 to Present",
      points: [
        "Help organize academic and student activities.",
        "Prepare meeting documentation and coordinate with members.",
      ],
      links: [],
    },
  ],

  skills: [
    { group: "Hardware", items: "ESP32, Arduino Uno, CrowPanel HMI displays, servos, color and ultrasonic sensors, circuit design, breadboarding, hardware troubleshooting" },
    { group: "Programming", items: "Embedded C/C++, C++, Java, Visual Basic, Arduino" },
    { group: "Design tools", items: "AutoCAD, Proteus, PCB layout" },
    { group: "AI", items: "Edge AI" },
    { group: "Writing", items: "Technical blog posts, build guides, Shopify publishing, meeting documentation" },
    { group: "Soft skills", items: "Problem-solving, teamwork, communication, time management" },
  ],

  education: [
    { school: "Holy Cross of Davao College", program: "Bachelor of Science in Computer Engineering", dates: "2022 to Present" },
  ],

  certifications: [
    { name: "Introduction to Programming Seminar", issuer: "", date: "", image: "", links: [] },
    { name: "Basic Computer Networking Workshop", issuer: "", date: "", image: "", links: [] },
    { name: "Occupational Safety and Health Orientation", issuer: "", date: "", image: "", links: [] },
  ],
};
