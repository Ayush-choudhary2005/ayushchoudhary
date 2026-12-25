const gh = (repo) => `https://github.com/Ayush-choudhary2005/${repo}`

export const repoOf = (project) => project.code.split('/').pop()

export const links = {
  email: 's.choudharyayush05@gmail.com',
  github: 'https://github.com/Ayush-choudhary2005',
  linkedin: 'https://www.linkedin.com/in/choudhary-ayush-s',
  // Put a version without the phone number at public/resume.pdf, then set '/resume.pdf'.
  resume: null,
}

// Each id needs an icon in icons.jsx and something to play with in toys.jsx. `label` is the short desktop name.
export const projects = [
  {
    id: 'api-security', name: 'API Security Platform', label: 'API Security', short: 'Spots and blocks API attacks as they happen', featured: true,
    about: 'A multi-tenant platform that watches API traffic, spots attacks with rules and machine learning, and blocks the attacker automatically.',
    shot: { src: '/shots/api-security.webp', alt: 'Landing page of the API Security platform, with a live threat report panel' },
    figures: [['260', 'multi-tenancy regression tests'], ['11', 'tenant-isolation attack scenarios'], ['10,000', 'events buffered if the collector is down']],
    details: [
      { title: 'What happens to a request', steps: [
        ['Capture', 'Middleware in the customer\'s API puts each event on an in-memory queue. A background thread sends it, so the request never waits on the network.'],
        ['Ingest', 'The collector checks the hashed SDK key, limits the rate, drops duplicates and removes secrets.'],
        ['Detect', 'Rules catch known attacks. An Isolation Forest model catches traffic that is unusual for that project.'],
        ['Respond', 'The address is blocked for five minutes, and Slack or Discord gets an alert.'],
        ['Investigate', 'Related alerts within ten minutes are joined into one MITRE ATT&CK chain, and Gemini can write up what happened.'],
      ] },
      { title: 'What counts as an attack', table: [
        ['Attack', 'Triggers after', 'Stage'],
        ['Password guessing', '5 failed logins in 60 seconds', 'Credential access'],
        ['Endpoint scanning', '15 different paths in 60 seconds', 'Reconnaissance'],
        ['Request burst', '30 requests in 10 seconds', 'Impact'],
        ['Combined attack', '2 rules at once', 'Multi-stage'],
        ['Unusual behaviour', 'Anomaly score above 2.5', 'Discovery'],
      ] },
      { title: 'Decisions I made', points: [
        'A tenant ID from the client is never trusted. The server works out access itself, and an IDOR attack suite tries to get around it.',
        'Each project gets its own baseline. A slow export API is not flagged for being slow, but a sudden spike in a fast service is.',
        'If the collector goes down, the customer\'s API keeps running. Events wait in a queue with a fixed limit, so memory cannot run out.',
        'Changing or resetting a password ends every open session, and login errors never reveal whether an account exists.',
      ] },
      { title: 'It guards my other project', text: 'Info Social reports its traffic to this platform and refuses visitors from addresses it has blocked.', open: 'info-social' },
    ],
    stack: ['Python', 'Flask', 'React', 'PostgreSQL', 'WebSockets', 'scikit-learn', 'Google OAuth 2.0', 'Gemini', 'Docker'],
    code: gh('API-Security-Analytics-Dashboard'),
    demo: 'https://api-security-analytics-dashboard-vyfe.onrender.com',
    demoNote: 'The demo server sleeps when idle, so the first load can take a minute.',
  },
  {
    id: 'info-social', name: 'Info Social', label: 'Info Social', short: 'A news feed that lets you stop scrolling', featured: true,
    about: 'Short, sourced posts on science, history and news in the card format of social apps, without the parts that make those apps hard to put down.',
    shot: { src: '/shots/info-social.webp', alt: 'Info Social showing its Science feed, with a source link under each post' },
    figures: [['5', 'categories'], ['3', 'automated scripts a day'], ['12', 'posts at a time, then you choose']],
    details: [
      { title: 'How a story gets published', steps: [
        ['Gather', 'GitHub Actions starts three scripts every day. They read feeds such as BBC News and NPR, and Wikipedia\'s "On this day".'],
        ['Read', 'News older than 48 hours is skipped. Where a site allows it, the script reads the full article, not just the headline.'],
        ['Rewrite', 'A language model on Groq turns it into a short, plain summary and is told to stick to the source.'],
        ['Check', 'No source link means no post. The database also refuses any link it has already published.'],
        ['Show', 'The site reads from Supabase and has no permission to write to it.'],
      ] },
      { title: 'What I left out on purpose', points: [
        'No "for you" ranking built to keep people scrolling.',
        'No autoplay, no streaks and no infinite scroll. You tap to see more, and the feed has an end.',
        'Time spent is counted on the device and shown only to the reader.',
        'The more controversial "Unbelievable" stories stay out of the main feed, in their own tab.',
      ] },
      { title: 'Built to run unattended', points: [
        'The three scripts run half an hour apart and on their own, so one failing does not stop the others.',
        'Calls alternate between two models to stay under free limits, and wait and retry when Groq says to slow down.',
        'Hosting, database, scheduling and rewriting all run on free tiers.',
      ] },
      { title: 'Protected by my other project', text: 'Middleware sends every page request to my API Security platform and fetches its list of blocked addresses every 30 seconds. If the platform is down, the news still loads.', open: 'api-security' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase (PostgreSQL)', 'Groq API', 'GitHub Actions', 'Vercel'],
    code: gh('Info_Social'), demo: 'https://infosocial.vercel.app',
  },
  {
    id: 'bond-engine', name: 'Bond Pricing Engine', label: 'Bond Engine', short: 'Prices over three million bonds a second',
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
    id: 'document-summary', name: 'Document Summary Assistant', label: 'Summariser', short: 'Shows which sentences made the summary',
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
    id: 'rfm-segmentation', name: 'Customer Segmentation', label: 'Segments', short: 'Finds the valuable customers slipping away',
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
  {
    id: 'task-scheduler', name: 'Task Scheduler', short: 'Runs background jobs by priority, and retries failures',
    about: 'A job scheduling engine in plain Java, with worker threads, priorities, delays and retries.',
    points: [
      'Two queues work together: one holds jobs until their time comes, the other hands ready jobs out by priority.',
      'Failed jobs retry with growing, randomised delays so they do not all come back at once.',
      'Jobs that keep failing go to a dead-letter list instead of being lost.',
    ],
    figures: [],
    stack: ['Java', 'Maven'],
    code: gh('Task-Scheduler'),
  },
]

export const jobs = [
  {
    id: 'jcf', role: 'Web Developer Intern', org: 'Jaipur Club Foot', when: 'May to July 2026',
    about: "I looked after the organisation's web presence, from the code to the hosting, and gave the team a way to edit the site without coding.",
    sites: [['jaipurclubfoot.com', 'https://jaipurclubfoot.com'], ['harlalsinghmali.in', 'https://harlalsinghmali.in']],
    details: [
      { title: 'An admin portal, so nobody has to code', text: 'I built an admin portal for the website. The team can change its content themselves, without opening a code editor or waiting for a developer.', demo: true },
      { title: 'Running the hosting', text: "I managed the website's hosting through cPanel, so I was responsible for the live site as well as the code." },
      { title: 'Rebuilding the main website', points: [
        'Led the full-stack revamp of jaipurclubfoot.com.',
        'Moved volunteer and organisation records from paper to a secure database.',
        'Improved frontend performance and user experience.',
      ] },
      { title: 'Two more portals', text: 'Alongside the main site, I managed two other portals for the startup.' },
      { title: "The Director's portfolio", text: 'I designed and deployed harlalsinghmali.in, a site for their research publications and patents.' },
    ],
    points: [
      ['Led the full-stack revamp of ', ['jaipurclubfoot.com', 'https://jaipurclubfoot.com'], ', moving volunteer and organisation records from paper to a secure database.'],
      ['Designed and deployed ', ['harlalsinghmali.in', 'https://harlalsinghmali.in'], ", a portfolio of the Director's research publications and patents."],
      ['Built an admin portal so the team can edit the website without coding.'],
      ['Managed the hosting through cPanel, along with two other portals.'],
      ['Improved frontend performance and user experience.'],
    ],
  },
  {
    id: 'truviz', role: 'Creative & Operations Intern', org: 'Truviz', when: 'January to June 2025',
    about: 'I made digital assets for corporate clients and helped keep several projects moving at once.',
    details: [
      { title: 'What I did', points: [
        'Delivered every asset on time, across projects running side by side.',
        'Coordinated stakeholders in a fast-moving agency.',
      ] },
    ],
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
