// Everything the page says. After a change, run: node build.mjs
//
// To add a project, add one entry to `projects`. The order here is the order on the page.
//   areas     one or more of the keys below, used by the filter
//   alt       describes the picture, which is drawn in visuals.mjs under the repo's name
//   image     a file in img/, instead of a drawing
//   featured  true gives it a big card, which also needs `line` and `result`
//   demo      a live page, with `demoLabel` for the link
export const intro = {
  name: 'Anoushah Wasif',
  role: 'AI full stack engineer',
  photo: 'anoushah-wasif.webp',
  headline: 'I build security tools for AI and software.',
  line: 'I make AI agents, web apps and cloud accounts harder to attack.',
  about: [
    'I’m an AI full stack engineer with five years of software experience. At work I build LLM systems that people use every day. In my own projects I build tools that find, rank and explain security risks.',
    'I test my models on data they haven’t seen, and each number here says what it was measured on.',
  ],
  description: 'AI full stack engineer. I build security tools for AI and software, from AI agent firewalls to vulnerability ranking.',
};

// The short facts under the headline.
export const facts = [
  ['Now', 'Software Engineer (AI) at Ember.ai'],
  ['Experience', '5 years in software'],
  ['Degree', 'BS Computer Science, gold medalist'],
  ['Certified by', 'ISC2, Microsoft and Oracle'],
];

export const contact = {
  email: 'anoushahwasif@gmail.com',
  cv: 'Anoushah_Wasif_CV.pdf',
  links: [
    ['GitHub', 'https://github.com/AnoushahWasif'],
    ['LinkedIn', 'https://www.linkedin.com/in/anoushah-wasif-42395b1b8'],
    ['Kaggle', 'https://www.kaggle.com/anoushah'],
  ],
};

export const areas = { ai: 'AI security', security: 'Security tools', ml: 'Machine learning', web: 'Web apps', other: 'Other' };

export const projects = [
  {
    repo: 'agent-firewall', name: 'Agent Firewall', areas: ['ai', 'security'], featured: true,
    line: 'Stops AI agents from being tricked into leaking data',
    text: 'Sits between an AI agent and its tools, checks every call, asks a person about risky ones and stops secrets from leaving.',
    result: { figure: '24 → 0', label: 'attacks that leaked data on 24 held-out attacks, without and with the firewall' },
    tech: ['Python', 'MCP', 'LoRA fine-tuning'],
    alt: '24 held-out attacks: all 24 leak with the firewall off, none with it on',
  },
  {
    repo: 'threatlens', name: 'ThreatLens', areas: ['security', 'web', 'ai'], featured: true,
    line: 'Shows a team which security holes to fix first',
    text: 'Scans a project’s dependencies, ranks each vulnerability by how likely it is to be exploited, and drafts a threat model with AI for a person to review.',
    result: { figure: '145', label: 'findings ranked from a 7-package demo, with the actively exploited one on top' },
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'Terraform', 'AWS'],
    alt: 'Packages ranked by risk: pillow 75, exploited now, then django 44, pyyaml, requests and werkzeug',
  },
  {
    repo: 'access-review', name: 'Access Review', areas: ['web', 'security'], featured: true,
    line: 'Checks who still has access to what',
    text: 'Managers keep or revoke each person’s access. The next sync confirms that revoked access is really gone, and auditors get an evidence pack they can verify.',
    result: { figure: '317', label: 'access grants across 5 systems in the demo company' },
    tech: ['C#', 'ASP.NET Core', 'React', 'PostgreSQL', 'Docker'],
    alt: 'A reviewer sees no sign-in for 248 days and revokes the access; the next sync confirms it is gone',
  },
  {
    repo: 'mcp-security-scanner', name: 'MCP Security Scanner', areas: ['ai', 'security'], featured: true,
    line: 'Finds poisoned tools before an AI agent uses them',
    text: 'Scans MCP servers for hidden instructions, tools that change after install and risky settings. Runs in the browser too, so nothing you paste is uploaded.',
    result: { figure: '145 of 178', label: 'published attacks caught in a blind test, on servers it had never seen' },
    tech: ['Python', 'Next.js', 'GitHub Action', 'SARIF'],
    alt: 'A tool description that tells the AI to read a private key. In a blind test the scanner caught 145 of 178 such attacks', demo: 'https://anoushahwasif.github.io/mcp-security-scanner/', demoLabel: 'Try it',
  },
  {
    repo: 'haunted-haveli', name: 'Haunted Haveli', areas: ['security', 'web'], featured: true,
    line: 'Real hackers broke in, and now they haunt a Lahore haveli',
    text: 'Three days of recorded attacks, replayed as ghosts in a 3D house. Click a ghost to read what it typed, or switch on a defence and see who it would have kept out.',
    result: { figure: '444 of 446', label: 'break-ins on Halloween 2019 that logging in with keys only would have stopped' },
    tech: ['TypeScript', 'three.js', 'Python', 'MITRE ATT&CK'],
    image: 'haveli-open.webp', alt: 'A brick haveli at night with ghosts at the gate and in the courtyard, a pile of purple boxes and a garden full of holes', demo: 'https://anoushahwasif.github.io/haunted-haveli/', demoLabel: 'Open the haveli',
  },
  {
    repo: 'islamabad-open-world', name: 'Islamabad Open World', areas: ['web', 'other'], featured: true,
    line: 'A driving game in my city, built from real map data',
    text: 'Drive from Blue Area to the Margalla Hills by day, night or rain, find postcards of eight landmarks and race three time trials. Runs in the browser, on a phone too.',
    result: { figure: '3,808', label: 'real roads and 4,560 real buildings, with invented ones filling the gaps' },
    tech: ['TypeScript', 'three.js', 'OpenStreetMap'],
    image: 'islamabad.webp', alt: 'Driving down a Blue Area street at night, between office blocks with lit windows and shopfronts', demo: 'https://anoushahwasif.github.io/islamabad-open-world/', demoLabel: 'Play it',
  },
  {
    repo: 'two-pots', name: 'Two Pots', areas: ['web'], featured: true,
    line: 'One bank account, split into two clear balances',
    text: 'Keeps my money and family money apart inside one account. Shows what came in and went out between any two dates. Works offline, syncs through a Google Sheet, and has an Android app.',
    result: { figure: '192', label: 'web tests, covering two devices in sync and changes made offline' },
    tech: ['React', 'TypeScript', 'Java', 'Apps Script'],
    image: 'two-pots.webp', alt: 'Home screen with two drawn pots and made-up demo balances', demo: 'https://anoushahwasif.github.io/two-pots/?demo', demoLabel: 'Try the demo',
  },
  {
    repo: 'incident-room', name: 'Incident Room', areas: ['web', 'security'], featured: true,
    line: 'A live room for handling a security incident',
    text: 'A team handles a security incident together and sees every change live. If someone’s connection drops, they get what they missed, in order.',
    result: { figure: '0', label: 'updates missed by 100 simulated people, with 285 connections cut and a server killed' },
    tech: ['C#', 'SignalR', 'React', 'PostgreSQL'],
    alt: '285 connections cut and one server killed, with 0 updates missed',
  },
  {
    repo: 'good-enough', name: 'Good Enough', areas: ['ai', 'ml', 'security'],
    text: 'Does this job need an AI model? Naming the weakness in 400 new security reports, a simple classifier was right 83.8% of the time and the better of two small AI models 63.5%.',
    tech: ['Python', 'scikit-learn', 'Ollama', 'FastAPI', 'React'], alt: 'Right answers out of 400: simple classifier 335, name lookup 292, 7B AI model 254, 3B AI model 179',
    demo: 'https://anoushahwasif.github.io/good-enough/', demoLabel: 'See every answer',
  },
  {
    repo: 'which-day', name: 'Which Day', areas: ['web'],
    text: 'A time zone converter that shows which day it is there, not only what time. Covers 7,898 cities from 1900 to 2100, clock changes included.',
    tech: ['TypeScript', 'React', 'Vite', 'Playwright'], alt: 'Monday 18 January, 9:00 AM in Faisalabad is Sunday 17 January, 11:00 PM in New York',
    demo: 'https://anoushahwasif.github.io/which-day/', demoLabel: 'Try it',
  },
  {
    repo: 'korean-wedding-gift', name: 'Korean Wedding Gift', areas: ['web', 'other'],
    text: 'Guests at Korean weddings give cash, and the right amount is hard to guess. Answer up to five questions and get a suggestion, with the source behind every step.',
    tech: ['TypeScript', 'React', 'Vite', 'Playwright'], alt: 'A white envelope with yellow notes, and the suggested amount, 300,000 won',
    demo: 'https://anoushahwasif.github.io/korean-wedding-gift/', demoLabel: 'Try it',
  },
  {
    repo: 'vuln-triage', name: 'Vuln Triage', areas: ['security', 'web'],
    text: 'Ranks the vulnerabilities in a lockfile or SBOM by what to fix first. On four old public projects it put the 139 most dangerous findings at the top.',
    tech: ['Python', 'FastAPI', 'React', 'Ollama'], alt: 'The 139 most dangerous findings fill rows 1 to 139; a severity sort spreads them down to row 570',
  },
  {
    repo: 'aws-misconfig-auditor', name: 'AWS Misconfig Auditor', areas: ['security', 'ai'],
    text: 'Finds risky AWS settings from an offline export with 17 fixed rules. A local AI model explains each finding and can’t change it.',
    tech: ['Python', 'boto3', 'Ollama', 'SARIF'],
    alt: 'Critical finding: root user has no MFA. 14 findings in all, 1 critical, 9 high and 4 medium',
  },
  {
    repo: 'erpnext-invoice-mcp', name: 'ERPNext Invoices', areas: ['ai'],
    text: 'Claude reads a supplier invoice, plain code checks it, and a person approves it before ERPNext gets a draft. Tested on a real ERPNext.',
    tech: ['Python', 'MCP', 'ERPNext', 'Docker'],
    alt: 'Ten test invoices: five good ones saved as drafts after approval, five bad ones blocked',
  },
  {
    repo: 'prompt-injection-guard', name: 'Prompt Injection Guard', areas: ['ai', 'ml'],
    text: 'Flags attempts to hijack a chatbot before they reach it. Catches 97.4% of attacks and flags 0.8% of normal prompts on a random test split of 2,932.',
    tech: ['Python', 'scikit-learn', 'FastAPI'], alt: 'A prompt goes through the guard, which allows it, asks for a review or blocks it',
    demo: 'https://anoushahwasif.github.io/prompt-injection-guard/', demoLabel: 'Try it',
  },
  {
    repo: 'phishing-url-detector', name: 'Phishing URL Detector', areas: ['ai', 'ml', 'security'],
    text: 'Warns about phishing from the link alone, in a Chrome extension. Catches 62.5% of phishing hosts it has never seen at a 0.99% false-alarm rate.',
    tech: ['Python', 'FastAPI', 'TypeScript', 'Chrome'], alt: 'A browser with a red warning over a page with a phishing score of 0.997',
  },
  {
    repo: 'network-intrusion-detection', name: 'Network Intrusion Detection', areas: ['ai', 'ml', 'security'],
    text: 'Spots attacks in network traffic and says why. Caught 91.1% of attacks at a 4.7% false-alarm rate on the official UNSW-NB15 test file.',
    tech: ['Python', 'LightGBM', 'SHAP', 'Streamlit'], alt: '100 dots, 91 of them lit, for the 91.1% of attacks caught',
  },
  {
    repo: 'log-anomaly-detection', name: 'Log Anomaly Detection', areas: ['ml'],
    text: 'Finds failing jobs in 11.2 million log lines. Catches 97.9% of failing HDFS test blocks at 20 alerts per 1,000, with no labels in training.',
    tech: ['Python', 'PyTorch', 'scikit-learn'],
    alt: 'One highlighted log line among many: Receiving empty packet for block',
  },
  {
    repo: 'dns-server-python', name: 'DNS Server', areas: ['security'],
    text: 'A DNS server written from the raw bytes up. Resolves from the root servers, blocks known bad sites, and flags malware-made names and hidden tunnels.',
    tech: ['Python', 'SQLite', 'Docker'],
    alt: 'The DNS server answers a normal name, blocks a known bad site and flags a malware-made name',
  },
  {
    repo: 'home-security-lab', name: 'Home Security Lab', areas: ['security'],
    text: 'Turns what attackers do in an SSH honeypot into incidents tagged with MITRE ATT&CK techniques, with the evidence for each tag.',
    tech: ['Python', 'Terraform', 'AWS', 'Cowrie'], alt: 'Sessions per day in the sample data: 26, 44, 16, 0, 14, 30 and 30',
  },
  {
    repo: 'secure-fastapi-template', name: 'Secure FastAPI Template', areas: ['security'],
    text: 'A ready-to-use Python API whose build fails on a leaked secret, a vulnerable dependency, risky code or an unsafe container.',
    tech: ['FastAPI', 'Terraform', 'AWS Lambda', 'GitHub Actions'],
    alt: 'Checks for secrets, packages, code and the container, then deploy',
  },
  {
    repo: 'fraud-detection-pipeline', name: 'Fraud Detection Pipeline', areas: ['ml'],
    text: 'Card-fraud model with checked data, tracked experiments and a scoring API. Catches 37 of 52 test frauds at about 1 alert per 1,000 transactions.',
    tech: ['Python', 'MLflow', 'FastAPI', 'Docker'], alt: '52 dots for 52 frauds, 37 of them lit',
  },
  {
    repo: 'customer-churn-prediction', name: 'Customer Churn Prediction', areas: ['ml'],
    text: 'Predicts which telecom customers will leave, with a cut-off chosen by cost. Catches 335 of 374 leavers in the test set.',
    tech: ['Python', 'scikit-learn', 'pandas'], alt: '374 dots for customers who left, 335 of them lit',
  },
  {
    repo: 'demand-forecasting', name: 'Demand Forecasting', areas: ['ml'],
    text: 'Forecasts daily sales of 100 products two weeks ahead. Beat the baseline on all 8 forecast dates of the final 8 weeks.',
    tech: ['Python', 'LightGBM', 'statsmodels'], alt: 'Forecast error on 8 dates: the model is below the simple average every time',
  },
  {
    repo: 'review-sentiment-insights', name: 'Review Sentiment Insights', areas: ['ml'],
    text: 'Reads Amazon reviews and names what unhappy customers complain about. 93.2% accurate on 400,000 held-out reviews.',
    tech: ['Python', 'scikit-learn', 'NLP'], alt: 'Bar chart of complaints: not as expected and never arrived lead with 10.7% each',
  },
  {
    repo: 'nba-match-predictor', name: 'NBA Match Predictor', areas: ['ml'],
    text: 'Gives the home team’s chance of winning before tip-off, from past games only. Called 64.9% of 3,690 test-season games.',
    tech: ['Python', 'Elo', 'scikit-learn'], alt: '64.9% of games called right, against 55.6% for always picking the home team',
  },
  {
    repo: 'video-auto-editor', name: 'Video Auto Editor', areas: ['other'],
    text: 'Finds the silences and “um”s in a talk, lets you check every cut in the browser, then renders the edit. All on your own laptop.',
    tech: ['Python', 'Whisper', 'ffmpeg', 'Ollama'], alt: 'A sound wave with a silence and an um marked to cut',
  },
  {
    repo: 'text-to-print', name: 'Text to Print', areas: ['other'],
    text: 'Describe an object and a local AI model writes a 3D model of it, rendered in a sandbox and put through seven printability checks.',
    tech: ['Python', 'OpenSCAD', 'Ollama'],
    alt: 'A 3D desk tray made from the words: a desk tray 120 x 80 mm',
  },
  {
    repo: 'auth-system', name: 'Auth System', areas: ['security', 'web'],
    text: 'Email and password sign-in for Node.js, with bcrypt hashing, short-lived tokens, rate limits and security headers.',
    tech: ['Node.js', 'Express', 'JWT'],
    alt: 'A sign-in form, with a 15 minute access token and a 7 day refresh cookie',
  },
  {
    repo: 'csslp-notes', name: 'CSSLP Study Notes', areas: ['security', 'other'],
    text: 'My notes for the CSSLP secure-software exam: 615 terms across all eight domains, explained in plain words.',
    tech: ['Python', 'Markdown'],
    alt: 'Bar chart of terms in each of the 8 exam domains, 615 in all',
  },
];

// Small projects from when I was learning: repo, what it is, tech, live page.
export const learning = [
  ['Pantry-Tracker', 'Pantry inventory app', 'Next.js, Firebase', 'https://pantry-tracker-nu.vercel.app'],
  ['AI-Chatbot', 'Chat app on the Gemini API', 'Next.js'],
  ['Weather_Application', 'City weather with live suggestions', 'JavaScript'],
  ['URL_shortner', 'URL shortener', 'Flask, SQLite'],
  ['Predictive_Maintenance', 'Equipment failure prediction', 'scikit-learn'],
  ['AI-FaceNet-Models', 'Face recognition experiments', 'Keras'],
  ['AI-Models', 'Classification, regression and clustering', 'Jupyter'],
  ['Analysis_Using_AI', 'Diabetes and penguin data analysis', 'Jupyter'],
  ['Small_Data_Science_Projects', 'Small data science projects', 'Python'],
  ['Python_Small_Projects', 'Small games and scripts', 'Python'],
];

export const skills = {
  'AI and ML': ['Claude and Gemini APIs', 'LLM pipelines', 'MCP', 'RAG', 'scikit-learn', 'PyTorch', 'computer vision'],
  Security: ['AI agent security', 'threat modelling', 'Semgrep', 'Trivy', 'Gitleaks', 'SBOM'],
  Backend: ['Python', 'FastAPI', 'C#', 'ASP.NET Core', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis'],
  Frontend: ['TypeScript', 'React', 'Next.js', 'Angular', 'Tailwind', 'three.js'],
  'Cloud and delivery': ['AWS', 'Azure', 'Kubernetes', 'Docker', 'Terraform', 'GitHub Actions'],
};

// One line each, without client details.
export const work = [
  ['Ember.ai', 'Software Engineer (AI)', 'Nov 2025 to now', 'Build LLM pipelines and full-stack Python systems that finance teams use every day.'],
  ['Bloomberg, via US client', 'Full Stack Developer, part-time contract', 'Sept 2024 to Dec 2025', 'Led development of a Capture the Flag security platform with C#, React and Kubernetes.'],
  ['KALSOFT', 'Jr. Software Engineer', 'Feb 2024 to Mar 2025', 'Built an AI-powered real estate platform with .NET and Angular, and cut API responses from 3 minutes to under a second.'],
  ['Light Green', 'Junior Software Engineer', 'Oct 2021 to Dec 2023', 'Built secure REST APIs with .NET, with delivery pipelines on AWS and Azure.'],
];
export const internships = [
  ['KALSOFT', 'Software Engineer Intern', 'Nov 2023 to Feb 2024', 'Collected large datasets with Python and worked on .NET backends.'],
  ['Emumba', 'Developer Intern', 'Sept to Oct 2023', 'Built the Node.js backend and database for a to-do app.'],
  ['National Centre for Physics', 'AI Intern', 'Aug to Oct 2023', 'Built real-time face detection and recognition with OpenCV and FaceNet.'],
];
export const education = ['Shifa Tameer-e-Millat University, Islamabad', 'BS Computer Science', '2020 to 2024', 'Gold medalist, CGPA 3.9 out of 4.0'];
export const certs = [
  ['Certified in Cybersecurity (CC)', 'ISC2'], ['SQL AI Developer Associate (DP-800)', 'Microsoft, 2026'], ['Agentic AI Certified Foundations Associate', 'Oracle, 2026'], ['Create Machine Learning Models in Azure', 'Microsoft'],
];
