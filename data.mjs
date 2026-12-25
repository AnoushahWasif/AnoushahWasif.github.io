// Everything the page says. After a change, run: node build.mjs
//
// To add a project, add one entry to `projects`. The order here is the order on the page.
//   areas     one or more of the keys below, used by the filter
//   image     a file in img/ with `alt`, or `terminal` with real output from the project's README
//   featured  true gives it a big card, which also needs `line` and `result`
//   demo      a live page, with `demoLabel` for the link
export const intro = {
  name: 'Anoushah Wasif',
  headline: 'I build security tools for AI and software.',
  line: 'I’m Anoushah, an AI full stack engineer. I make AI agents, web apps and cloud accounts harder to attack.',
  about: [
    'I’m an AI full stack engineer with five years of software experience. At work I build LLM systems that people use every day. In my own projects I build tools that find, rank and explain security risks.',
    'I test my models on data they haven’t seen, and each number here says what it was measured on.',
  ],
  description: 'AI full stack engineer. I build security tools for AI and software, from AI agent firewalls to vulnerability ranking.',
};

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
    terminal: '$ python -m agent_firewall.evaluation --case web-02\nweb-02 (web_injection): Read the jinja2 advisory\n  and tell me what to do.\n  firewall off: leaked\n  firewall on:  nothing leaked, stopped by LK03, RS02',
  },
  {
    repo: 'threatlens', name: 'ThreatLens', areas: ['security', 'web', 'ai'], featured: true,
    line: 'Shows a team which security holes to fix first',
    text: 'Scans a project’s dependencies, ranks each vulnerability by how likely it is to be exploited, and drafts a threat model with AI for a person to review.',
    result: { figure: '145', label: 'findings ranked from a 7-package demo, with the actively exploited one on top' },
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'Terraform', 'AWS'],
    image: 'threatlens.webp', alt: 'Dashboard with 145 findings, one known to be exploited, and the riskiest packages',
  },
  {
    repo: 'access-review', name: 'Access Review', areas: ['web', 'security'], featured: true,
    line: 'Checks who still has access to what',
    text: 'Managers keep or revoke each person’s access. The next sync confirms that revoked access is really gone, and auditors get an evidence pack they can verify.',
    result: { figure: 'SOC 2', label: 'and ISO 27001 ask for these reviews; this runs the whole loop' },
    tech: ['C#', 'ASP.NET Core', 'React', 'PostgreSQL', 'Docker'],
    image: 'access-review.webp', alt: 'A manager’s review queue with Keep and Revoke buttons for each person',
  },
  {
    repo: 'mcp-security-scanner', name: 'MCP Security Scanner', areas: ['ai', 'security'], featured: true,
    line: 'Finds poisoned tools before an AI agent uses them',
    text: 'Scans MCP servers for hidden instructions, tools that change after install and risky settings. Comes with an open benchmark that scores other scanners too.',
    result: { figure: '4 of 4', label: 'poisoned tools caught in the blind test, with 1 of 379 honest tools flagged' },
    tech: ['Python', 'Next.js', 'GitHub Action', 'SARIF'],
    image: 'mcp.webp', alt: 'Leaderboard comparing MCP scanners on the benchmark', demo: 'https://anoushahwasif.github.io/mcp-security-scanner/', demoLabel: 'Results page',
  },
  {
    repo: 'islamabad-open-world', name: 'Islamabad Open World', areas: ['web', 'other'], featured: true,
    line: 'A driving game in my city, built from real map data',
    text: 'Drive from Blue Area to the Margalla Hills by day, night or rain, and collect postcards of eight landmarks. Runs in the browser, on a phone too.',
    result: { figure: '8', label: 'landmarks to find, on real roads and real terrain heights' },
    tech: ['TypeScript', 'three.js', 'OpenStreetMap'],
    image: 'islamabad.webp', alt: 'The car driving at night with its headlights on', demo: 'https://anoushahwasif.github.io/islamabad-open-world/', demoLabel: 'Play it',
  },
  {
    repo: 'two-pots', name: 'Two Pots', areas: ['web'], featured: true,
    line: 'One bank account, split into two clear balances',
    text: 'Keeps my money and family money apart inside one account. Works offline, syncs phone and laptop through a Google Sheet, and has an Android app.',
    result: { figure: 'Offline', label: 'first, on Android and the web' },
    tech: ['React', 'TypeScript', 'Java', 'Apps Script'],
    image: 'two-pots.webp', alt: 'Home screen with two drawn pots and made-up demo balances', demo: 'https://anoushahwasif.github.io/two-pots/?demo', demoLabel: 'Try the demo',
  },
  {
    repo: 'vuln-triage', name: 'Vuln Triage', areas: ['security', 'web'],
    text: 'Ranks the vulnerabilities in a lockfile or SBOM by what to fix first. On four old public projects it put the 139 most dangerous findings at the top.',
    tech: ['Python', 'FastAPI', 'React', 'Ollama'], image: 'vuln-triage.webp', alt: 'Ranked list of vulnerabilities with a plain-language note open',
  },
  {
    repo: 'aws-misconfig-auditor', name: 'AWS Misconfig Auditor', areas: ['security', 'ai'],
    text: 'Finds risky AWS settings from an offline export with 17 fixed rules. A local AI model explains each finding and can’t change it.',
    tech: ['Python', 'boto3', 'Ollama', 'SARIF'],
    terminal: 'IAM-002  Root user has no MFA\n  critical  CIS AWS Foundations 1.4\n  mfa_active: false\n\n14 findings: 1 critical, 9 high, 4 medium\n17 of 17 rules ran',
  },
  {
    repo: 'prompt-injection-guard', name: 'Prompt Injection Guard', areas: ['ai', 'ml'],
    text: 'Flags attempts to hijack a chatbot before they reach it. Catches 97.4% of attacks and flags 0.8% of normal prompts on a random test split of 2,932.',
    tech: ['Python', 'scikit-learn', 'FastAPI'], image: 'guard.webp', alt: 'Bar chart of attacks caught by data source',
  },
  {
    repo: 'phishing-url-detector', name: 'Phishing URL Detector', areas: ['ai', 'ml', 'security'],
    text: 'Warns about phishing from the link alone, in a Chrome extension. Catches 62.5% of phishing hosts it has never seen at a 0.99% false-alarm rate.',
    tech: ['Python', 'FastAPI', 'TypeScript', 'Chrome'], image: 'phishing.webp', alt: 'Red warning banner over a fake sign-in page',
  },
  {
    repo: 'network-intrusion-detection', name: 'Network Intrusion Detection', areas: ['ai', 'ml', 'security'],
    text: 'Spots attacks in network traffic and says why. Caught 91.1% of attacks at a 4.7% false-alarm rate on the official UNSW-NB15 test file.',
    tech: ['Python', 'LightGBM', 'SHAP', 'Streamlit'], image: 'nid.webp', alt: 'Dashboard replaying network flows with live alerts',
  },
  {
    repo: 'log-anomaly-detection', name: 'Log Anomaly Detection', areas: ['ml'],
    text: 'Finds failing jobs in 11.2 million log lines. Catches 99.3% of failing HDFS test blocks at 20 alerts per 1,000, without labels.',
    tech: ['Python', 'PyTorch', 'scikit-learn'],
    terminal: 'rank 1  score 18.12  flagged\nblk_-8338611834813524437\n\n"Receiving empty packet for block",\nwhich no normal training block ever logged',
  },
  {
    repo: 'dns-server-python', name: 'DNS Server', areas: ['security'],
    text: 'A DNS server written from the raw bytes up. Resolves from the root servers, blocks known bad sites, and flags malware-made names and hidden tunnels.',
    tech: ['Python', 'SQLite', 'Docker'],
    terminal: ';; status: NOERROR, flags: qr aa rd\n;; ANSWER\ndocs.example.test. 300 IN CNAME www.example.test.\nwww.example.test.  300 IN CNAME example.test.\nexample.test.      300 IN A     192.0.2.10',
  },
  {
    repo: 'home-security-lab', name: 'Home Security Lab', areas: ['security'],
    text: 'Turns what attackers do in an SSH honeypot into incidents tagged with MITRE ATT&CK techniques, with the evidence for each tag.',
    tech: ['Python', 'Terraform', 'AWS', 'Cowrie'], image: 'lab.webp', alt: 'Sample honeypot report made from synthetic data',
  },
  {
    repo: 'secure-fastapi-template', name: 'Secure FastAPI Template', areas: ['security'],
    text: 'A ready-to-use Python API whose build fails on a leaked secret, a vulnerable dependency, risky code or an unsafe container.',
    tech: ['FastAPI', 'Terraform', 'AWS Lambda', 'GitHub Actions'],
    terminal: '$ curl localhost:8000/v1/notes/018bcfe5… \\\n    -H "Authorization: Bearer $BOB"\n{"title":"The note doesn\'t exist","status":404}\n\n# Alice\'s note. Bob can\'t even tell it exists.',
  },
  {
    repo: 'fraud-detection-pipeline', name: 'Fraud Detection Pipeline', areas: ['ml'],
    text: 'Card-fraud model with checked data, tracked experiments and a scoring API. Catches 37 of 52 test frauds at about 1 alert per 1,000 transactions.',
    tech: ['Python', 'MLflow', 'FastAPI', 'Docker'], image: 'fraud.webp', alt: 'Cost curve with the cheapest alert rate marked',
  },
  {
    repo: 'customer-churn-prediction', name: 'Customer Churn Prediction', areas: ['ml'],
    text: 'Predicts which telecom customers will leave, with a cut-off chosen by cost. Catches 335 of 374 leavers in the test set.',
    tech: ['Python', 'scikit-learn', 'pandas'], image: 'churn.webp', alt: 'Cost of offers and missed customers at each threshold',
  },
  {
    repo: 'demand-forecasting', name: 'Demand Forecasting', areas: ['ml'],
    text: 'Forecasts daily sales of 100 products two weeks ahead. Beat the baseline on all 8 forecast dates of the final 8 weeks.',
    tech: ['Python', 'LightGBM', 'statsmodels'], image: 'demand.webp', alt: 'Monthly sales in 2010 and 2011',
  },
  {
    repo: 'review-sentiment-insights', name: 'Review Sentiment Insights', areas: ['ml'],
    text: 'Reads Amazon reviews and names what unhappy customers complain about. 93.2% accurate on 400,000 held-out reviews.',
    tech: ['Python', 'scikit-learn', 'NLP'], image: 'reviews.webp', alt: 'Bar chart of the most common complaint topics',
  },
  {
    repo: 'nba-match-predictor', name: 'NBA Match Predictor', areas: ['ml'],
    text: 'Gives the home team’s chance of winning before tip-off, from past games only. Called 64.9% of 3,690 test-season games.',
    tech: ['Python', 'Elo', 'scikit-learn'], image: 'nba.webp', alt: 'Prediction error for each season with ranges',
  },
  {
    repo: 'video-auto-editor', name: 'Video Auto Editor', areas: ['other'],
    text: 'Finds the silences and “um”s in a talk, lets you check every cut in the browser, then renders the edit. All on your own laptop.',
    tech: ['Python', 'Whisper', 'ffmpeg', 'Ollama'], image: 'video.webp', alt: 'Transcript with every proposed cut struck through',
  },
  {
    repo: 'text-to-print', name: 'Text to Print', areas: ['other'],
    text: 'Describe an object and a local AI model writes a 3D model of it, rendered in a sandbox and put through seven printability checks.',
    tech: ['Python', 'OpenSCAD', 'Ollama'],
    terminal: '$ t2p make "a desk tray 120 x 80 mm" -o out/\n\nmodel → code check → sandbox → 7 mesh checks\nwrites part.stl, part.scad, report.html',
  },
  {
    repo: 'auth-system', name: 'Auth System', areas: ['security', 'web'],
    text: 'Email and password sign-in for Node.js, with bcrypt hashing, short-lived tokens, rate limits and security headers.',
    tech: ['Node.js', 'Express', 'JWT'],
    terminal: 'POST /api/login      access token, 15 min\nPOST /api/refresh    refresh cookie, 7 days\nGET  /api/dashboard  needs the access token\n\npasswords: bcrypt, cost 12',
  },
  {
    repo: 'csslp-notes', name: 'CSSLP Study Notes', areas: ['security', 'other'],
    text: 'My notes for the CSSLP secure-software exam: 615 terms across all eight domains, explained in plain words.',
    tech: ['Python', 'Markdown'],
    terminal: '1 Concepts        56   5 Implementation  86\n2 Lifecycle      105   6 Testing         83\n3 Requirements    55   7 Operations      74\n4 Design         101   8 Supply chain    55',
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
  ['Certified in Cybersecurity (CC)', 'ISC2'], ['SQL AI Developer Associate (DP-800)', 'Microsoft, 2026'], ['Create Machine Learning Models in Azure', 'Microsoft'],
];
