const gh = (repo) => `https://github.com/Ayush-choudhary2005/${repo}`

export const links = {
  email: 's.choudharyayush05@gmail.com',
  github: 'https://github.com/Ayush-choudhary2005',
  linkedin: 'https://www.linkedin.com/in/choudhary-ayush-s',
  // Put a version without the phone number at public/resume.pdf, then set '/resume.pdf'.
  resume: null,
}

// Order matters: the first project is the main gate.
export const projects = [
  {
    id: 'api-security', name: 'API Security Platform', short: 'Spots and blocks API attacks as they happen',
    art: 'shield', wall: 'indigo',
    about: 'A multi-tenant platform that watches API traffic, flags unusual behaviour with machine learning and blocks attackers automatically.',
    points: [
      'Server-side authorization never trusts a tenant ID sent by the client. An 11-scenario IDOR attack suite checks it.',
      'Sign-in covers Google OAuth 2.0, email verification, four roles, brute-force protection and session invalidation on password change.',
      'An async SDK sends telemetry without holding up requests. Keys are hashed and secrets are redacted.',
      'An Isolation Forest model drives auto-blocking, Slack and Discord alerts, and a live WebSocket dashboard.',
    ],
    figures: [['260', 'regression tests'], ['11', 'IDOR attack scenarios'], ['4', 'access roles']],
    stack: ['Python', 'Flask', 'React', 'PostgreSQL', 'WebSockets', 'Docker'],
    code: gh('API-Security-Analytics-Dashboard'),
    demo: 'https://api-security-analytics-dashboard-vyfe.onrender.com',
    demoNote: 'The demo server sleeps when idle, so the first load can take about 30 seconds.',
  },
  {
    id: 'info-social', name: 'Info Social', short: 'A news feed that lets you stop scrolling',
    art: 'gramophone', wall: 'madder',
    about: 'Short, sourced posts on science, history and news in the card format of social apps, without autoplay, streaks or infinite scroll.',
    points: [
      'Three GitHub Actions scripts run every day, pull from public sources and rewrite each item in plain language through Groq.',
      'An item without a working source link is thrown away, and stories already posted are skipped.',
      'The website can only read the Supabase database. All writing happens in the pipeline.',
    ],
    figures: [['5', 'categories'], ['3', 'daily scripts']],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Groq API', 'GitHub Actions'],
    code: gh('Info_Social'), demo: 'https://infosocial.vercel.app',
  },
  {
    id: 'bond-engine', name: 'Bond Pricing Engine', short: 'Prices over three million bonds a second',
    art: 'scales', wall: 'verdigris',
    about: 'A fixed-income pricing and risk engine built for the Yubi Challenge. One engine is exact, the other is fast, and each keeps the other honest.',
    points: [
      'The reference engine works in 40-digit decimals and never touches a float.',
      'The fast engine uses vectorised NumPy and agrees with the reference to within 3e-15.',
      'It also covers yield curves, risk measures and demand elasticity, through a CLI, a FastAPI service and a web page.',
    ],
    figures: [['3.25M+', 'bond prices a second'], ['92%+', 'test line coverage']],
    stack: ['Python', 'NumPy', 'FastAPI', 'Pydantic', 'Docker'],
    code: gh('Bond_Pricing_Engine'),
  },
  {
    id: 'document-summary', name: 'Document Summary Assistant', short: 'Shows which sentences made the summary',
    art: 'scroll', wall: 'madder',
    about: 'Upload a PDF or a photo of a page and get a summary, with the chosen sentences highlighted in the original text.',
    points: [
      'A stateless Express API validates uploads and handles one file or a batch.',
      'PDF parsing and Tesseract OCR feed an extractive summarizer, with an optional Claude API mode.',
      'Summaries export as TXT, Markdown or PDF. History stays in the browser.',
    ],
    figures: [['3', 'export formats'], ['20', 'summaries kept locally']],
    stack: ['Node.js', 'Express.js', 'React', 'Vite', 'Tesseract.js', 'Claude API'],
    code: gh('document-summary-assistant'), demo: 'https://document-summary-assistant-sandy.vercel.app',
  },
  {
    id: 'collabflow', name: 'CollabFlow', short: 'One login, many separate team workspaces',
    art: 'car', wall: 'indigo',
    about: 'A project management workspace where one person can belong to several teams, with a different role in each.',
    points: [
      'Workspaces are isolated, and permissions are checked again on every request.',
      'The drag-and-drop Kanban board updates instantly and rolls back if the network fails.',
      'Creating a workspace and its owner happens in one MongoDB transaction, so neither is left orphaned.',
    ],
    figures: [['4', 'roles per workspace']],
    stack: ['React', 'Express.js', 'MongoDB', 'JWT', 'dnd-kit'],
    code: gh('collab_work'),
  },
  {
    id: 'rfm-segmentation', name: 'Customer Segmentation in SQL', short: 'Finds the valuable customers slipping away',
    art: 'pots', wall: 'verdigris',
    about: 'A PostgreSQL project that repairs a malformed retail dataset, then groups customers by how recently, how often and how much they buy.',
    points: [
      'Window functions rebuild the customer and region missing from most rows.',
      'Quartile scores for recency, frequency and spend place each customer in one of five segments.',
      'Valuable customers who had stopped buying made up about 23% of revenue, more than the best current segment at about 16%.',
    ],
    figures: [['30,000', 'raw transactions'], ['100', 'customers'], ['5', 'segments']],
    stack: ['PostgreSQL', 'SQL window functions', 'CTEs'],
    code: gh('retail-rfm-segmentation-sql'),
  },
]

export const jobs = [
  {
    role: 'Web Developer Intern', org: 'Jaipur Club Foot', when: 'May to July 2026',
    points: [
      ['Led the full-stack revamp of ', ['jaipurclubfoot.com', 'https://jaipurclubfoot.com'], ', moving volunteer and organisation records from paper to a secure database.'],
      ['Designed and deployed ', ['harlalsinghmali.in', 'https://harlalsinghmali.in'], ", a portfolio of the Director's research publications and patents."],
      ['Improved frontend performance and user experience.'],
    ],
  },
  {
    role: 'Creative & Operations Intern', org: 'Truviz', when: 'January to June 2025',
    points: [
      ['Delivered digital assets for corporate clients, every one on time, across projects running side by side.'],
      ['Coordinated stakeholders in a fast-moving agency.'],
    ],
  },
]

export const honours = [
  ['Rank 17', 'All India, out of 600+ colleges, at NEC, IIT Bombay. Led the team as Joint Secretary of E-Cell VIT-AP.'],
  ['5,000+', 'people at the VITAURA tech fest, where I was Design Lead across three club teams.'],
  ['230+', 'LeetCode problems solved in Java.'],
]

export const skills = [
  ['Languages', ['Java', 'Python', 'JavaScript', 'SQL', 'HTML5', 'CSS3']],
  ['Frameworks', ['React', 'Next.js', 'Node.js', 'Express.js', 'Flask', 'Socket.io', 'Tailwind CSS', 'React Router']],
  ['Data and backend', ['PostgreSQL', 'MongoDB', 'Supabase', 'REST APIs', 'WebSockets', 'JWT', 'OAuth 2.0']],
  ['Tools', ['Git', 'GitHub Actions', 'Docker', 'Vercel', 'Figma', 'VS Code']],
]
