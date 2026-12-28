/* =====================================================================
   YOUR WEBSITE'S TEXT. This is the only file you need for everyday edits.

   How to edit
   - Change only the words between "quotation marks".
   - To add an item, copy a whole line from { to }, paste it below, and edit it.
     Every line in a list ends with a comma, except the last one.
   - To remove an item, delete its whole line.
   - To use a "quotation mark" inside your text, put a backslash first: \"
   - If a page goes blank after an edit, a comma or a quotation mark is missing.

   Pictures go in the img folder. Refer to them as "img/file-name.jpg".
   Capital and small letters must match the file name exactly.
   Visitors can read this file, so keep private notes out of it.
   ===================================================================== */
window.SITE = {

  /* ---------- HOME: your name, photo and introduction ---------- */
  name: "Sarah Mulla",
  photo: "img/sarah.jpg",          /* also used on the Contact page */
  intro: "In The Bell Jar, every fig on the tree is a different life, and picking one means losing the rest. I study computer engineering, and I keep reaching for another fig.",

  /* ---------- HOME: the figs on the tree ----------
     The painting has 16 figs, so keep 16 lines. To feature something new, replace one of them:
     a 17th line would not show, because there is no painted fig for it to open.
     The first 15 run from the top of the tree to the bottom. The 16th is the fig by the trunk, lower left.
     title: heading on the card     text: one or two short sentences
     icon:  the drawing inside the fig. Choose from:
            brush cap chip flag food globe hall hang henna key line peak pin quill sat search sprout sun weight yarn
     go:    the page the card links to: "professional", "personality", "contact", or "" for no link */
  figs: [
    { title: "Exchange Summer, London", text: "Summer school at University College London, finished with first class.", icon: "hall", go: "professional" },
    { title: "Poetry and reading", text: "I read, and sometimes I write back. Sylvia Plath is the reason there's a fig tree here.", icon: "quill", go: "" },
    { title: "Aerospace", text: "SAMA Sat, a 2U CubeSat. I worked on its computer and communications at Sharjah Space and Astronomy Hub.", icon: "sat", go: "professional" },
    { title: "Embedded Systems", text: "Designed, etched, drilled and soldered PCBs.", icon: "chip", go: "professional" },
    { title: "Cybersecurity", text: "A live penetration test at the 11th Global Collegiate Penetration Testing Competition in Dubai.", icon: "key", go: "professional" },
    { title: "Crochet", text: "Self taught, I have crocheted cardigans, dragons, toys, headbands and tops.", icon: "yarn", go: "personality" },
    { title: "Data Science and Engineering", text: "Worked for Garde Robe, New York and built an ML inference API, automated data pipelines and a Shopify widget for fashion retail.", icon: "hang", go: "professional" },
    { title: "Sustainability", text: "Khalifa University's Young Future Energy Leaders programme, 2027.", icon: "sun", go: "professional" },
    { title: "Research", text: "Requirements Engineering with Dr. Dana Dghyam, and the Future17 program by the University of Exeter.", icon: "search", go: "professional" },
    { title: "Chancellor's Scholar", text: "A full merit scholarship to AUS, given to the top 10 of more than 1,000.", icon: "cap", go: "professional" },
    { title: "Machine learning", text: "RedLine AI looks for fraud. Another project models gene expression in PCOS.", icon: "line", go: "professional" },
    { title: "Painting", text: "I paint too, so of course the tree had to be a painted one.", icon: "brush", go: "" },
    { title: "Henna", text: "Drawn by hand, for the love of it. It's the same steady hand I solder with.", icon: "henna", go: "personality" },
    { title: "Powerlifting", text: "An athlete on the AUS Powerlifting Team, working towards a stronger me.", icon: "weight", go: "personality" },
    { title: "Diplomacy", text: "I have chaired AUS Model UN two times.", icon: "globe", go: "professional" },
    { title: "Still ripening", text: "I graduate in 2028. This one is whatever comes next, and I'm not picking it early.", icon: "sprout", go: "contact" }
  ],

  /* ---------- PROFESSIONAL: heading and introduction ---------- */
  professionalTitle: "Professional",
  professionalIntro: "I'm a computer engineering student at the American University of Sharjah, minoring in engineering management. I like work that starts as code and ends as something you can hold.",

  /* ---------- PROFESSIONAL: experience and education, newest first ----------
     Add a new job or degree here. Each line gets its own fig. */
  timeline: [
    { when: "Oct 2026 to now", role: "Lab Grader", at: "American University of Sharjah, College of Engineering, part time", text: "I grade Digital Systems lab work: logic circuit designs, Boolean expressions and whether the build actually does what the paper says." },
    { when: "Jun to Aug 2026", role: "Engineering Intern, CubeSat Lab", at: "Sharjah Space & Astronomy Hub, Space Science Department", text: "Built a 2U CubeSat with a team, focusing on the on-board computer and communications. Designed, routed, etched, drilled and soldered the PCB that integrates its subsystems." },
    { when: "Jan to Jun 2026", role: "Data Engineering Intern", at: "Garde Robe, New York, remote and part time", text: "Developed a serverless ML inference API and automated Python ETL pipelines for fashion retail data. Built a cross-platform fashion social app in Figma and a Shopify widget for merchants." },
    { when: "Jun to Jul 2025", role: "Summer school", at: "University College London", text: "Three credits, first class." },
    { when: "2024 to 2028", role: "BSc Computer Engineering", at: "American University of Sharjah, minor in Engineering Management", text: "3.91 CGPA. Chancellor's Scholar, a merit-based 100% fee waiver for the top 10 of 1,000+. Coursework in computer networks, microcontrollers, AI and Python in data science, database systems, C++ and electronics. Chaired AUS Model UN twice." }
  ],

  /* ---------- PROFESSIONAL: hackathons and competitions ----------
     result: shown in gold, such as "2nd place". Use "" to leave it out.
     when:   a date. Use "" to leave it out.
     icon:   same choices as the figs above.
     link:   paste a LinkedIn post address here to show a "See the post" link. Use "" for none. */
  hackathons: [
    { name: "CPTC penetration testing", result: "", when: "August to October 2025", text: "An eight-hour live penetration test at the 11th Global Collegiate Penetration Testing Competition in Dubai.", icon: "key", link: "" },
    { name: "Sharjah Tourism Innovation Hackathon", result: "1st place, AED 20,000", when: "2026", text: "Won as team Rihla, with a tourism promotion platform.", icon: "pin", link: "" },
    { name: "Odoo hackathon", result: "Honorary mention", when: "", text: "Built a CRM that helps restaurants manage food waste.", icon: "food", link: "" },
    { name: "CSAW LLM CTF Attack", result: "2nd place", when: "", text: "Competed at New York University Abu Dhabi.", icon: "flag", link: "" }
  ],

  /* ---------- PROFESSIONAL: projects ----------
     The first project is shown large.
     picture: a photo such as "img/pcb.jpg", or one of the built-in drawings: "dunes", "bars", "grid"
     link and linkText: optional. Use "" for none. */
  projects: [
    { name: "SAMA Sat", picture: "img/pcb.jpg", text: "A 2U CubeSat carrying a camera and a GPS payload, built with a team at the Sharjah Space & Astronomy Hub. My part was the on-board computer, the communications subsystem and the PCB that ties the subsystems together.", link: "https://www.instagram.com/p/DbGbI9hoYGa/", linkText: "Watch my DIY PCB reel" },
    { name: "Rihla", picture: "dunes", text: "A tourism promotion platform. It won first place and AED 20,000 at the Sharjah Tourism Innovation Hackathon 2026.", link: "", linkText: "" },
    { name: "RedLine AI", picture: "bars", text: "A fraud detection pipeline in Python and PyTorch, end to end from data ingestion to an inference API.", link: "", linkText: "" },
    { name: "PCOS gene expression", picture: "grid", text: "Statistical modelling in Python on high-dimensional biological datasets.", link: "", linkText: "" }
  ],

  /* ---------- PROFESSIONAL: skills ----------
     "Group name": ["skill", "skill"] */
  skills: {
    "Programming": ["Python", "PyTorch", "C", "C++", "Assembly", "JavaScript", "HTML/CSS", "Bash", "PHP", "MySQL", "Git"],
    "Engineering": ["MATLAB", "SolidWorks", "OrCAD", "KiCAD", "Multisim", "STM32", "Arduino", "Systems Tool Kit", "Webots"],
    "Cloud and security": ["AWS Lambda", "FastAPI", "Burp Suite", "Hack The Box"],
    "Languages I speak": ["English", "Hindi", "Marathi"]
  },

  /* ---------- PROFESSIONAL: programmes, honour societies, clubs ----------
     Programmes and societies: ["Name", "Detail under the name"]. Use "" for no detail. */
  programmes: [
    ["Young Future Energy Leaders", "Khalifa University, Abu Dhabi, 2026 to 2027"],
    ["Future17 research", "University of Exeter, remote, 2026"],
    ["Future Thought Leaders", "Research on LLMs in requirements engineering, under Dr. Dana Dghyam"],
    ["McKinsey.org Forward", "Remote programme, April to June"]
  ],
  societies: [
    ["Tau Beta Pi", "Engineering honour society"],
    ["IEEE HKN", "Electrical and computer engineering honour society"],
    ["Alpha Lambda Delta", "First-year honour society"]
  ],
  clubs: ["Computer Engineering Club", "Society of Cybersecurity", "AUS Racing", "IEEE Solid State Circuits Society", "IEEE EMBS", "IEEE Robotics and Automation Society"],
  references: "References are available on request.",   /* "" hides this line */

  /* ---------- PERSONALITY: heading and introduction ---------- */
  personalityTitle: "Personality",
  personalityIntro: "Crochet hook, henna cone, paintbrush, soldering iron. These are from my Instagram, where I keep a small record of what I make and where I've been.",

  /* ---------- PERSONALITY: Instagram reels ----------
     To add one: save a screenshot in the img folder, then add a line.
     link: on Instagram, choose Share, then Copy link.
     size: "big", "wide" or "" (a normal square) */
  reels: [
    { img: "img/pcb.jpg", text: "A PCB I made from scratch", link: "https://www.instagram.com/p/DbGbI9hoYGa/", size: "big" },
    { img: "img/hike.jpg", text: "Finals over, first hike ever", link: "https://www.instagram.com/p/Dg47ZZJI0bx/", size: "wide" },
    { img: "img/beach.jpg", text: "Crochet by the sea", link: "https://www.instagram.com/p/C57qSsaPs6T/", size: "" },
    { img: "img/cable.jpg", text: "A charging cable that grew leaves", link: "https://www.instagram.com/p/CzI_yJQvZ0J/", size: "" },
    { img: "img/makkah.jpg", text: "Matcha in Makkah", link: "https://www.instagram.com/p/DhOgO1NNk76/", size: "" }
  ],

  /* ---------- CONTACT ---------- */
  contactTitle: "Come and sit under the tree",
  contactText: "Write to me about an internship, a research project or a hardware idea. I'm based in the UAE.",
  email: "g00103745@aus.edu",
  links: [
    { name: "LinkedIn", text: "sarah-mulla716", link: "https://www.linkedin.com/in/sarah-mulla716" },
    { name: "GitHub", text: "Sarahh716", link: "https://github.com/Sarahh716" },
    { name: "Instagram", text: "@angel.of.small.death_", link: "https://www.instagram.com/angel.of.small.death_/" }
  ]
};
