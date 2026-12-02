// All the text on the site lives here, so you can edit it without touching components.
export const ME = {
  name: "Rajani Shrestha",
  role: "Web Developer at Cloud Sathi Software",
  intro: "Web Developer at Cloud Sathi Software. I design interfaces in Figma and build them in React.",
};

export const HELLO =
  "I am Rajani, a web developer who designs and builds interfaces. This diary holds my work and the story behind it. Choose a page from the contents.";

// the three lines that take turns under "Right now I'm"
export const NOW = ["designing interfaces in Figma", "building with React", "at Cloud Sathi Software"];

// the contents page: title and the small line shown on hover
export const PAGES = [
  { id: "about", title: "About Me", hint: "who I am" },
  { id: "journey", title: "My Journey", hint: "how I got here" },
  { id: "skills", title: "My Skills", hint: "what I use" },
  { id: "projects", title: "My Projects", hint: "what I have made" },
  { id: "world", title: "My Little World", hint: "things I enjoy" },
  { id: "contact", title: "Contact Me", hint: "say hello" },
];

/**
 * Each section is a list of "sheets". If a section has more than one sheet,
 * the diary shows flip buttons. `kind` decides how a sheet is drawn (see Sheets.js).
 */
export const SECTIONS = {
  about: [
    {
      title: "Introduction",
      kind: "intro",
      text: "I am a BCIS graduate who moved from teaching computer science into design and front-end development. Today I work as a Web Developer at Cloud Sathi Software, shaping interfaces and building them in React.",
      stats: [["BCIS", "graduate, 2024"], ["React", "since Dec 2023"], ["2026", "Web Developer"]],
    },
    {
      title: "Education & languages",
      kind: "education",
      rows: [
        ["2019 – 2024", "BCIS", "Boston International College"],
        ["2017 – 2019", "+2 Science", "Notre Dame Secondary School"],
      ],
      groups: [
        ["Languages", ["Nepali", "English"]],
        ["Working style", ["Communication", "Teamwork", "Problem solving", "Adaptability", "Quick learning"]],
      ],
    },
  ],
  journey: [
    {
      title: "Timeline",
      kind: "timeline",
      items: [
        ["2019 – 2024", "BCIS", "Boston International College"],
        ["Dec 2023 – Feb 2024", "Frontend Intern", "Intelzy Software, my first React work"],
        ["Jan 2025 – May 2026", "Computer Science Teacher", "Sirjana English School, Valmiki Siksha Sadan"],
        ["May – Jul 2026", "UI/UX & Frontend Intern", "Cloud Sathi Software"],
        ["Jul 2026 – now", "Web Developer", "Cloud Sathi Software"],
      ],
    },
    {
      title: "Role highlights",
      kind: "highlights",
      items: [
        ["Web Developer, Cloud Sathi Software", "Working with the development team on interface design and frontend features, and designing user-friendly screens."],
        ["Computer Science Teacher", "Taught computer science and everyday IT skills, and guided students through practical applications and troubleshooting."],
        ["Frontend Intern, Intelzy Software", "Completed frontend tasks for web projects and gained hands-on exposure to React JS."],
      ],
    },
  ],
  skills: [
    {
      title: "Toolbox",
      kind: "groups",
      groups: [
        ["Design", ["Figma", "UI/UX design", "Canva", "Photoshop", "Illustrator"]],
        ["Frontend", ["HTML", "CSS", "JavaScript", "React.js"]],
        ["Beyond the web", ["Python", "Java", "Streamlit", "YOLOv9", "EasyOCR"]],
      ],
    },
    {
      title: "Certificates & training",
      kind: "certs",
      items: [
        ["Career Essentials in Data Analysis", "Microsoft and LinkedIn"],
        ["Career Essentials in Generative AI", "Microsoft and LinkedIn"],
        ["Artificial Intelligence and Machine Learning", "Course"],
        ["Programming for Problem Solving in Python", "20-hour course"],
        ["Residential Workshop", "Certificate, Nagarkot"],
        ["BIC Hackathon V1.0", "Participant"],
        ["Nawa Prabartan Udhami Bikash Sammelan", "Project presenter, Hetauda"],
      ],
    },
  ],
  projects: [
    {
      title: "Selected work",
      kind: "projects",
      featured: { title: "eduland.com.np", text: "My first React project.", url: "https://eduland.com.np" },
      rows: [
        ["2024", "Nepali License Plate Detection", "Python, EasyOCR, YOLOv9"],
        ["2023", "SickSense, disease detection", "Python, Streamlit, Google Colab"],
        ["2022", "Chamena, canteen management", "Java, Android Studio"],
      ],
    },
  ],
  world: [
    {
      title: "Pinned notes",
      kind: "board",
      items: [
        ["A place I love", "add a photo"],
        ["On my desk", "add a photo"],
        ["Currently reading", "add a title"],
        ["Always listening to", "add a song"],
      ],
    },
  ],
  contact: [
    {
      title: "Get in touch",
      kind: "contact",
      items: [
        ["Email", "rajani.65shrestha@gmail.com", "mailto:rajani.65shrestha@gmail.com"],
        // ["Phone", "+977-9814140455", "tel:+9779814140455"],
        ["Location", "Bharatpur, Chitwan, Nepal", null],
      ],
    },
  ],
};

// page numbers are worked out from how many sheets each section has
export const START = {};
let n = 3;
PAGES.forEach((p) => {
  START[p.id] = n;
  n += SECTIONS[p.id].length;
});
