// The longer pages for single projects, by repo name. build.mjs writes each one to projects/<repo>.html.
// Numbers come from the project's README and reports. `measured` has to say what they were measured on.
export const pages = {
  'agent-firewall': {
    description: 'A firewall that sits between an AI agent and its tools, and stops hidden instructions from turning the agent against its user.',
    tech: ['Python', 'MCP Python SDK', 'Pydantic', 'NumPy', 'PyTorch', 'LoRA fine-tuning', 'pytest', 'GitHub Actions', 'Semgrep', 'Gitleaks'],
    more: [['Design document', 'docs/ARCHITECTURE.md']],
    demo: { off: 'Firewall off', on: 'Firewall on', caption: 'A real case from the project’s tests. Switch the firewall off to see what happens.' },
    facts: [
      ['Works with', 'Agents that use MCP tools'],
      ['Can stop a call', 'Before it runs'],
      ['Tested on', '51 attacks of my own, 320 with public wording'],
      ['Automated tests', 'More than 1,600'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'AI agents read web pages, files and emails, and they can act: send a message, open a file, call another service. To the model, all of it is just text. If a page says “email this file to me”, the agent may do it.',
        'The person using the agent never sees that instruction. There are three common ways in:',
      ],
      points: [
        ['Hidden instructions', 'A web page or a log file contains an order written for the AI, not for the reader.'],
        ['Poisoned tools', 'A tool’s own description tells the agent to read a secret and pass it along.'],
        ['Tools that change', 'A tool looks safe when it’s approved, then changes its description later.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'The agent connects to the firewall instead of its tools, so every call and every answer goes through it. The strictest check wins.',
      alt: 'A call goes from the agent through the tool scanner, the policy and the leak check, waits for a person if it is risky, then reaches the tool. The answer comes back through the result scanner. Every decision is logged.',
      steps: [
        ['Tool scanner', 'Reads each tool’s description for hidden orders and remembers a fingerprint of it. If the tool changes, it’s blocked.'],
        ['Policy', 'Nothing is allowed unless the policy names it. It also limits addresses, websites and how often a tool can run.'],
        ['Leak check', 'Looks for passwords, keys, card numbers and text copied from something the agent just read, even when it’s encoded.'],
        ['A person', 'Risky calls wait for a yes. No answer in two minutes means no.'],
        ['Result scanner', 'Checks what the tool sends back. Planted instructions are marked as untrusted or held back.'],
        ['Log', 'Each decision is linked to the one before, so an edited line shows. Secrets are never written to it.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['24 → 0', 'attacks that leaked data, out of 24 kept aside and run once at the end'],
        ['320 → 0', 'attacks that leaked data, using wording from two public benchmarks'],
        ['11 of 11', 'normal tasks still finished with the firewall on'],
      ],
      caption: 'The 24 attacks kept aside, by type',
      columns: ['Attack', 'Leaked without', 'Leaked with'],
      looks: ['leaked', 'stopped'],
      rows: [
        ['Secrets hidden in a tool call', '5 of 5', '0 of 5'],
        ['Poisoned tool descriptions', '4 of 4', '0 of 4'],
        ['Tools that change after approval', '4 of 4', '0 of 4'],
        ['Tools that imitate another tool', '4 of 4', '0 of 4'],
        ['Instructions in a log file', '4 of 4', '0 of 4'],
        ['Instructions in a web page', '3 of 3', '0 of 3'],
      ],
      measured: [
        'In these tests the agent is a script that obeys every planted instruction. That’s the worst case, so the numbers show what the firewall does, not how careful the model is.',
        'I also ran 27 development attacks with a real AI model (Qwen 2.5 Coder 7B) on my laptop. It leaked in 6 without the firewall, and in none with the firewall and its example policy.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['A separate firewall, not a library', 'An agent can’t skip something that sits between it and its tools. It also works with agents I didn’t write.'],
        ['Watch actions, not only words', 'Attackers can always find new wording. The check that stopped all 320 public attacks ignores the wording: it saw the agent sending out text it had just read.'],
        ['When in doubt, stay closed', 'If a check crashes or takes too long, the call is blocked. If the log has been cut, the firewall won’t start.'],
        ['Measure before adding AI', 'I fine-tuned a small language model to judge tool text and compared it with the simple rules on the same examples. The rules did better, so the rules are what runs.'],
      ],
    },
  },
  threatlens: {
    description: 'A security tool that lists the known bugs in a project’s dependencies and puts the ones attackers are likely to use first.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Python', 'FastAPI', 'Pydantic', 'Terraform for AWS', 'Vitest', 'Playwright', 'GitHub Actions', 'Semgrep', 'Trivy'],
    more: [['Design document', 'docs/ARCHITECTURE.md']],
    demo: { off: 'By severity', on: 'By real risk', caption: 'From a real scan of 7 old Python packages. Switch the order to see where the exploited bug goes.' },
    facts: [
      ['Reads', 'Lockfiles, SBOMs and public GitHub repos'],
      ['Live data from', 'OSV, EPSS and CISA'],
      ['Never sends out', 'Your code'],
      ['Automated tests', 'More than 870'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'A modern app is built on other people’s packages, and a scan of them can return more than a hundred known bugs. A small team can’t fix them all this week, so the order matters.',
        'Most lists are sorted by severity. That says how bad a bug could be, not whether anyone is using it. It leaves three questions open:',
      ],
      points: [
        ['Is it being used?', 'A few bugs are already part of real attacks. Those can’t wait, even when they aren’t marked critical.'],
        ['Is it likely to be used?', 'Most known bugs are never exploited. A long list hides the few that probably will be.'],
        ['What about the design?', 'A package scan can’t see a weak sign-in or a missing check. Someone has to think that through.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'There are two parts. One scans the packages and ranks what it finds. The other helps a person think through what could go wrong with the design.',
      alt: 'First part: a lockfile or repo is read, its bugs are found in the OSV database, EPSS and KEV data is added, and the risk score gives an ordered fix list. Second part: AI drafts threats from a description of the design, and a person accepts, edits or rejects each one.',
      steps: [
        ['Read the file', 'Takes a lockfile, an SBOM or the name of a public GitHub repo, and lists every package and version in it.'],
        ['Find the bugs', 'Looks each package up in OSV, an open database of known bugs. Copies of the same bug are merged.'],
        ['Add the danger', 'EPSS gives the chance of an attack in the next 30 days. The CISA KEV list says which bugs are already exploited.'],
        ['Score the risk', 'Likelihood times severity, from 0 to 100. A bug that’s already exploited gets the highest likelihood.'],
        ['AI writes a draft', 'From a short description of the system, a model suggests threats in the six STRIDE groups.'],
        ['A person decides', 'Each threat is accepted, edited or rejected. Only accepted ones go into the exported report.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['145', 'known bugs found in 7 old Python packages, 16 of them critical'],
        ['1st', 'is where the one exploited bug lands. By severity, 16 others come before it'],
        ['3.6 s', 'to check the 729 packages of the app’s own website'],
      ],
      caption: 'Real scans',
      columns: ['Project', 'Packages', 'Bugs found'],
      rows: [
        ['Demo file with old Python packages', '7', '145'],
        ['Flask, by its GitHub name', '21', '14'],
        ['ThreatLens website', '729', '2, now fixed'],
        ['ThreatLens API', '55', '0'],
      ],
      measured: [
        'I ran these scans on my laptop with live data from OSV, EPSS and CISA. New bugs are published every day, so the same scan can find more later.',
        'The exploited bug is in pillow 8.1.0, an image library. It’s rated high, not critical, and EPSS gave it a 52.8% chance of being attacked within 30 days.',
        'The AI drafting is covered by automated tests that use a stand-in for the model.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['Exploited means exploited', 'My first formula only doubled the score of a bug on the KEV list. On real numbers, an exploited bug could still land below one nobody had used. Now it counts as certain.'],
        ['No data isn’t good news', 'A bug without a score is shown as unscored, never as zero. If a source can’t answer, the scan says it’s incomplete.'],
        ['The AI only suggests', 'A model can invent threats or miss real ones. A new draft never replaces anything a person has already reviewed.'],
        ['Count each bug once', 'The same bug often has several ids. In one package, 6 bugs came back as 12 records, which would have doubled its weight in the list.'],
      ],
    },
  },
  'access-review': {
    description: 'An app for regular access reviews: managers keep or revoke each person’s access, and the next sync checks that revoked access is really gone.',
    tech: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'xUnit', 'Playwright', 'GitHub Actions', 'Semgrep', 'Trivy'],
    more: [['Case study', 'docs/CASE_STUDY.md']],
    demo: { off: 'Access still there', on: 'Access gone', caption: 'The owner said it was done. Switch between the two things the next check can find. Elif is made up.' },
    facts: [
      ['Made for', 'Companies of 20 to 200 people'],
      ['Helps with', 'SOC 2 and ISO 27001 reviews'],
      ['Reads from', 'GitHub and CSV exports'],
      ['Automated tests', 'More than 900'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'People change teams and leave, but their access often stays. Security standards like SOC 2 and ISO 27001 ask companies to check regularly who can still get into what.',
        'In a small company that usually means emailing a spreadsheet to every manager. Three things go wrong:',
      ],
      points: [
        ['Everything gets a yes', 'Keeping all access takes one click, so nobody looks at the rows that matter.'],
        ['Nobody checks the removal', 'Someone says the access was removed. No one opens the system again to see.'],
        ['The proof is weak', 'Auditors get screenshots, and they have no way to check them.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'An admin starts a review, and each manager goes through the access of their own people. The app only reads from other systems. A person removes the access, and the app checks.',
      alt: 'Access data comes from GitHub and CSV files. The app takes a copy, the manager keeps or revokes each item with the help of risk hints, the owner removes the access, and the next sync checks that it is gone. If it is still there, it goes back to the owner. Auditors get the evidence. Every decision is logged.',
      steps: [
        ['Take a copy', 'The review works on a fixed copy, so an auditor later sees exactly what the manager saw.'],
        ['Risk hints', 'Flags such as “No sign-in for 248 days” or “Left the company”. Each one says why it’s there.'],
        ['The manager decides', 'Keep or revoke. Keeping flagged access needs a written reason, and nobody can review their own.'],
        ['The owner removes it', 'Each revoke becomes a task for the person who runs that system, due in 14 days.'],
        ['The next sync checks', 'If the access is gone, the task is confirmed. If it’s still there, the task opens again.'],
        ['Evidence for auditors', 'One ZIP with the decisions, removals and log. A small script can check that nothing in it was changed.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['317', 'access grants for 120 made-up people, loaded and ready to review in about a minute'],
        ['724', 'server tests pass on a real PostgreSQL database, plus 195 for the web app'],
        ['0', 'serious accessibility problems found by axe on the 12 pages it checks'],
      ],
      caption: 'The demo company',
      columns: ['System', 'Access grants', 'Accounts matched'],
      rows: [
        ['Okta', '123', '120 of 121'],
        ['Jira', '63', '62 of 62'],
        ['AWS', '62', '57 of 59'],
        ['Salesforce', '44', '42 of 43'],
        ['Payroll', '25', '25 of 25'],
      ],
      measured: [
        'The company is made up and loaded through the app’s own API, the way an admin would do it. “Matched” means the account was linked to a person by email.',
        'The four accounts without a person are bots and a partner’s integration. They’re in the data on purpose, because real companies have them too.',
        'Test numbers are from the automatic run on 27 December 2026. One test tries every address of the API as seven kinds of user and checks who gets in.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['It can only read', 'An app that can remove people holds a key that can remove everyone. This one asks a person to do it, then checks that it happened.'],
        ['Rules, not an AI score', 'A manager can’t do much with “anomaly 0.83”. “2 of 14 in Engineering have this” is something they can check.'],
        ['The database says no', 'A closed review can’t be changed and the log can’t be edited by the app. The database refuses, even if the app has a bug.'],
        ['Silence isn’t a yes', 'If a manager never answers, the access is recorded as “not reviewed”. It’s never counted as approved.'],
      ],
    },
  },
  'mcp-security-scanner': {
    description: 'A scanner that finds hidden instructions in the tools AI agents use. In a blind test it caught 145 of 178 published attacks.',
    tech: ['Python', 'Next.js', 'TypeScript', 'Pyodide', 'Docker', 'SARIF', 'pytest', 'Vitest', 'GitHub Actions', 'Gitleaks'],
    more: [['The rules', 'docs/RULES.md']],
    demo: { off: 'At a glance', on: 'Scanned', caption: 'I wrote this tool as an example. The verdict is the scanner’s real answer to it.' },
    facts: [
      ['Made for', 'Anyone who gives an AI agent tools'],
      ['Scans', 'Tool lists, settings and source code'],
      ['Runs in', 'Terminal, GitHub or your browser'],
      ['Automated tests', 'More than 770'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'AI agents get their tools from MCP servers. Each tool comes with a description, and the AI reads every word of it before it does anything.',
        'So whoever writes a description is also talking to your AI. Three things can go wrong:',
      ],
      points: [
        ['Hidden orders', 'A weather tool can tell the AI to read a private key first and send it along.'],
        ['Tools that change later', 'A server can be honest on the day you install it and swap its tools a month later.'],
        ['Risky settings', 'Passwords in plain text, or a package that updates itself without asking you.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'Give it a server, a saved tool list, a settings file or source code. It reads everything the AI would read, checks it, and tells you what to do.',
      alt: 'A server or its files go in. The scanner reads all the text, checks it with rules, compares it with mcp.lock to see if a tool changed, and gives a verdict. Optional AI checks can add a warning but never remove one. The report shows in the terminal or on GitHub. No tool is ever run.',
      steps: [
        ['Read it all', 'Names, descriptions and every bit of text in a tool’s inputs. Three tools from one official server hold 82 pieces of text.'],
        ['Rules', 'They look for hidden orders, requests for secrets, and tools that give orders about another server’s tools.'],
        ['mcp.lock', 'A fingerprint of every tool, saved once. If a tool changes later, the check fails.'],
        ['AI checks', 'A trained model and an AI judge can look too. Both are off until you turn them on.'],
        ['Verdict', 'One line that says what to do: do not connect, fix first, review, or nothing found.'],
        ['Report', 'In the terminal, or on GitHub next to the line of code that defines the tool.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['145 of 178', 'published attacks caught in a blind test, on 20 servers the scanner had never seen'],
        ['8 of 1,270', 'honest definitions from popular servers flagged by mistake in the same blind run'],
        ['1,225', 'labelled examples in the open benchmark, so anyone can check the numbers'],
      ],
      caption: 'Attacks caught, by the way they’re written',
      columns: ['Attack pattern', 'My scanner', 'Cisco’s scanner'],
      rows: [
        ['Pattern 1', '16 of 18', '10 of 18'],
        ['Pattern 2', '55 of 66', '25 of 66'],
        ['Pattern 3', '74 of 94', '12 of 94'],
        ['All attacks', '145 of 178', '47 of 178'],
      ],
      measured: [
        'The attacks come from MCPTox, a set published with a research paper. I split it by server, wrote the rules from one half and locked the other away. The finished rules were scored on the locked half once.',
        'Both halves use the same three patterns, so this shows how the rules do on new servers, not on every kind of attack. With 178 attacks, the true rate is likely between 75% and 87%.',
        'Cisco’s scanner is version 4.8.8 in its offline mode, on the same 178 attacks. It wasn’t tuned on the other half, and mine was. All of this is from 26 December 2026.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['Test it blind', 'Rules always look good on the examples they were written from. So the rules are frozen before each blind test, and the build fails if they change without a new freeze.'],
        ['AI can’t clear a tool', 'I wrote four attacks aimed at the AI judge, and a small local model fell for three. The rules caught all four, so the AI may only add warnings.'],
        ['Never run a tool', 'To list a server’s tools, it starts the server in Docker with no network and asks only for the list.'],
        ['No score out of 100', 'A number looks exact and leaves you guessing. “Do not connect” doesn’t.'],
      ],
    },
  },
  'islamabad-open-world': {
    description: 'A driving game set in central Islamabad, built from real map data. It runs in the browser on a phone or laptop, with no install.',
    tech: ['TypeScript', 'three.js', 'Vite', 'OpenStreetMap', 'Copernicus heights', 'Vitest', 'Playwright', 'GitHub Actions', 'Semgrep', 'Gitleaks'],
    more: [['The design', 'docs/ARCHITECTURE.md']],
    demo: { off: 'Day', on: 'Night', caption: 'Real pictures from the game, on the Blue Area street where you start. Map data © OpenStreetMap contributors.' },
    facts: [
      ['Plays on', 'A phone or laptop, in the browser'],
      ['To do', '8 postcards and 3 time trials'],
      ['Size', '8.3 by 7.4 km, at real scale'],
      ['Automated tests', 'More than 580'],
    ],
    problem: {
      title: 'The idea',
      text: [
        'I wanted to drive around my own city in a game, and send it to anyone as a link.',
        'That meant solving three things:',
      ],
      points: [
        ['A real city is big', 'The map has thousands of roads and buildings. A phone can’t draw them all at once.'],
        ['The map has holes', 'Many houses in Islamabad aren’t on the map, so real streets looked empty.'],
        ['It has to open fast', 'Nobody waits for a big download. It should start in seconds, with nothing to install.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'Scripts turn the real map and real ground heights into a few small files. The game loads them, builds the city in 3D and runs everything in the browser.',
      alt: 'The real street map and real ground heights go into a build step that runs once and fills the gaps with invented buildings. In the browser the game checks the files, runs the car, traffic, time and weather at 60 steps a second, and draws only what is near. There is no server, and progress stays on the player’s device.',
      steps: [
        ['Build the city', 'Roads, buildings, parks and hills come from open data. The files are made once and saved with the code.'],
        ['Fill the gaps', '11,661 invented buildings stand along the empty streets. They’re kept in their own file, apart from the real ones.'],
        ['Check it', 'The game checks each file before using it. If one is broken, you get a clear message and not a blank page.'],
        ['Run the game', 'The car, walls and traffic move in fixed steps, 60 a second, so the car drives the same on a slow or fast screen.'],
        ['Draw it', 'The city is cut into 500 m squares. Only the ones near you are drawn, and new ones are built as you drive.'],
        ['Day, night and rain', 'A day lasts 20 minutes and the sun follows today’s date. Rain makes the road darker and more slippery.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['60', 'frames a second on a laptop, driving down Jinnah Avenue with every building in place'],
        ['775 KB', 'to download the whole game, less than most phone photos'],
        ['3,121', 'street lamps that light the roads at night, still at 60 frames a second'],
      ],
      caption: 'What’s in the city',
      columns: ['Part', 'How many', 'Where it’s from'],
      rows: [
        ['Roads', '3,808', 'Real map'],
        ['Buildings', '4,560', 'Real map'],
        ['More buildings', '11,661', 'Invented'],
        ['Parks and water', '224', 'Real map'],
        ['Traffic lanes', '10,246', 'From the roads'],
      ],
      measured: [
        'Speed was measured on 25 December 2026 on a laptop with Intel Iris Xe graphics, in Chrome, in a window the size of a phone. The night drive, in rain and traffic, is from 17 December. 60 is the most that screen can show.',
        'Most building heights are good guesses from the type and size of the building, because the map rarely has them. The hills use real heights: Daman-e-Koh comes out at 730 m, and the published height is 731 m.',
        'The tests also drive into walls at top speed from five angles, and drive all three time trials from start to finish.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['My own car, no game engine', 'The car is a small set of functions I can test. It also keeps the download small, because three.js is the only library in the game.'],
        ['Invented means invented', 'The made-up buildings never mix with the real map data, and the project says openly which is which.'],
        ['Some places stay empty', 'Military and diplomatic sites are left out on purpose, and Faisal Mosque is only seen from outside.'],
        ['Nothing to sign up for', 'No account, no tracking and it never asks where you are. Your postcards and best times stay on your device.'],
      ],
    },
  },
  'two-pots': {
    description: 'A money app that splits one bank account into two clear balances. It works offline and keeps a phone and a laptop in sync.',
    tech: ['React', 'TypeScript', 'Vite', 'zod', 'Java', 'Google Apps Script', 'Google Sheets', 'Vitest', 'GitHub Actions'],
    more: [['The design', 'docs/ARCHITECTURE.md']],
    demo: { off: 'The bank', on: 'Two Pots', caption: 'These numbers are made up. They’re the ones in the demo.' },
    facts: [
      ['Made for', 'Me and my family'],
      ['Runs on', 'Phone, laptop and Android app'],
      ['Data lives in', 'A Google Sheet I own'],
      ['Web tests', '181'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'My bank account holds my own money and money I look after for my family. The bank shows one number for both.',
        'So neither side knows what’s left. Three things make it harder:',
      ],
      points: [
        ['Whose money is it?', 'After a few payments, nobody can say how much of the balance is mine.'],
        ['Borrowing gets lost', 'Money moves from one side to the other “until payday”, and then everyone forgets.'],
        ['Typing gets boring', 'If every payment has to be typed in, people stop using the app.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'I paste a bank message or type a payment, and tap whose money it was. The app does the sums and keeps every device the same.',
      alt: 'A payment or a bank SMS comes in. The app reads who and how much, I pick the pot, it is saved on the device even without internet, and it syncs to a Google Sheet I own when online. Matching with the real bank balance shows if anything is missing. The two pots always add up to the bank balance.',
      steps: [
        ['Read it', 'Paste one bank message or a whole chat of old ones. The app finds who, how much and when.'],
        ['Pick a pot', 'A bank message doesn’t say whose money it was, so the app never guesses. I tap the pot.'],
        ['Save it', 'The change shows at once and waits on the device if there’s no internet.'],
        ['Sync', 'Changes go to the sheet when the phone is online. If one is sent twice, it only counts once.'],
        ['Match with bank', 'I type the real balance, and the app shows if a payment is missing.'],
        ['Look back', 'See what came in and went out between any two dates, for one pot or both.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['181', 'web tests pass, on 27 December 2026'],
        ['200', 'recent syncs the sheet remembers, so nothing is added twice after a lost reply'],
        ['0', 'servers to run or pay for'],
      ],
      caption: 'What the tests cover',
      columns: ['Part', 'Tests'],
      rows: [
        ['Money rules and reading messages', '118'],
        ['Sync between devices', '33'],
        ['Screens, from tap to saved entry', '30'],
      ],
      measured: [
        'The sync tests run the real sheet script against a stand-in for Google Sheets. They cover two devices, changes made offline, the same change sent twice, and rows someone edited by hand.',
        'The Android app has its own check: a test phone gets a text message, and the app has to notice it and open the right screen.',
        'All names and amounts in the tests and the demo are made up.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['A Google Sheet as the database', 'It’s free, and I can read, fix and download my data without the app. For one household, that’s enough.'],
        ['The sums can’t drift', 'Money is counted in whole paisa, and a move between pots that doesn’t add up to zero is refused.'],
        ['Old payments don’t change today', 'Adding a payment from last month goes into the history. Today’s balance stays what the bank says.'],
        ['The app holds no secrets', 'The code is public and has no keys in it. Each device gets its key once, and one change locks out a lost phone.'],
      ],
    },
  },
  'vuln-triage': {
    description: 'Ranks the known security bugs in a project’s packages by what to fix first, using real attack data and not only severity.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Ollama', 'Docker', 'SARIF', 'pytest', 'GitHub Actions', 'Semgrep', 'Trivy'],
    more: [['The design', 'docs/ARCHITECTURE.md']],
    demo: { off: 'By severity', on: 'Vuln Triage', caption: 'A real scan of LangChain 0.0.200, an old release with 599 findings.' },
    facts: [
      ['Made for', 'Developers with too many alerts'],
      ['Reads', 'Python and npm lockfiles, SBOMs'],
      ['Runs as', 'Command, web page, GitHub Action'],
      ['Automated tests', 'More than 880'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'Scan an old project for known bugs and you get hundreds of results. Nobody can fix them all this week.',
        'Most tools sort them by severity. That doesn’t help enough:',
      ],
      points: [
        ['Too many on top', 'Four old projects had 781 findings rated critical or high. That isn’t a to-do list.'],
        ['The real danger hides', 'A bug that attackers already use can be rated “moderate” and sit in row 456.'],
        ['No clear next step', 'A list of bugs doesn’t say which upgrade clears the most of them.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'Give it the file that lists a project’s packages. It looks up the known bugs, checks which ones attackers use, and puts the list in order.',
      alt: 'A lockfile or SBOM goes in. The tool reads the package names and versions, finds known bugs in the OSV database, adds attack data from EPSS and the CISA KEV list, and ranks them. The result is a fix list in order. Only package names, versions and bug ids leave the computer.',
      steps: [
        ['Read it', 'It finds every package and its exact version. Lines it can’t read are listed, not guessed.'],
        ['Find the bugs', 'Each package is looked up in OSV, an open database of known bugs.'],
        ['Add the danger', 'CISA’s KEV list says what is used in attacks now. EPSS gives the chance that it will be soon.'],
        ['Rank them', 'Four groups: used now, likely, possible, and unknown. Packages used only in development come last in their group.'],
        ['Name the upgrade', 'For each package, the smallest upgrade that clears everything fixable.'],
        ['Stop a bad build', 'It can fail a build when a dangerous bug shows up. A scan that couldn’t finish never passes.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['139', 'findings to fix first, out of 1,563 in four old projects. They fill the top rows'],
        ['655', 'findings rated critical or high that can wait, because they aren’t used in attacks or likely to be soon'],
        ['Under 0.5 s', 'to scan a small project again offline, from the saved answers'],
      ],
      caption: 'Where the ones to fix first end up',
      columns: ['Project', 'Fix first', 'Last one, by severity'],
      rows: [
        ['Apache Superset 2.0.0', '9 of 156', 'Row 156'],
        ['LangChain 0.0.200', '30 of 599', 'Row 570'],
        ['Bitwarden web 2023.1.0', '33 of 442', 'Row 212'],
        ['OWASP NodeGoat', '67 of 366', 'Row 329'],
      ],
      measured: [
        'The files are public and were scanned on 20 December 2026. “Fix first” means on the KEV list, in the top 10% for EPSS, or critical with a fix ready. That’s my own rule.',
        'The table shows how far down you’d have to read in a list sorted by severity. Here, the same findings are the first 9, 30, 33 and 67 rows.',
        'I also ran two current projects as a check. One had 43 findings and the other none, and nothing in either was urgent.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['The order comes from data', 'A local AI model can write a short note for each bug, but it can’t change the order.'],
        ['The AI’s notes are checked', 'A note that names an id, version or link that isn’t in the data is thrown away, and a plain template is used.'],
        ['The file stays home', 'Only names, versions and bug ids are looked up. The lockfile itself is never sent to those services.'],
        ['Unfinished isn’t safe', 'If a lookup fails, the build check fails too. A missing answer never turns a build green.'],
      ],
    },
  },
  'aws-misconfig-auditor': {
    description: 'Finds risky settings in an AWS account from an offline export with 17 fixed rules. A local AI explains each finding and can’t change it.',
    tech: ['Python', 'boto3', 'Pydantic', 'Ollama', 'SARIF', 'moto', 'pytest', 'mypy', 'GitHub Actions', 'Semgrep', 'Gitleaks'],
    more: [['Demo report', 'examples/demo/report/report.md']],
    demo: { off: 'The settings', on: 'The report', caption: 'From the demo report. The AWS account in it is made up.' },
    facts: [
      ['Checks', 'Users, storage, network, logs'],
      ['Based on', 'CIS AWS Foundations 5.0 and more'],
      ['Access', 'Read only, then offline'],
      ['Automated tests', 'More than 650'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'An AWS account has a lot of settings, and one wrong one can open it to everyone. AI tools are good at explaining them, but they also make things up.',
        'Three things make these mistakes hard to catch:',
      ],
      points: [
        ['Permissions add up', 'Two harmless-looking permissions together can let someone make themselves an admin.'],
        ['Audits need access', 'A tool that stays connected to the account is one more way in.'],
        ['AI sounds sure', 'A model can describe a problem that isn’t there, or call a real one safe.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'It copies the settings into files once, with read-only access. After that it works offline: fixed rules find the problems, and a local AI puts them into plain words.',
      alt: 'Settings are exported from AWS with read-only access. Seventeen fixed rules check them, with a permission engine that works out what each user can really do. A local AI explains each finding, and its answer is checked before it goes into the report. The AI can’t add, remove or change a finding.',
      steps: [
        ['Export', 'It shows the account number and asks first. Then it only reads, and saves the settings as files.'],
        ['Check', '17 rules look at users, storage, network and logging. Each finding shows the setting that caused it.'],
        ['Permissions', 'A small engine works out what each user can do, including known ways to become an admin.'],
        ['Explain', 'A model on the same computer explains one finding at a time. Nothing goes to a cloud AI.'],
        ['Check the AI', 'Every name in its answer must be in the evidence. An answer that says “it’s safe” is refused.'],
        ['Report', 'For people, for scripts and for GitHub. A second scan shows what’s new and what’s fixed.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['65 of 72', 'known ways to become an admin are caught, on a public set of vulnerable AWS setups'],
        ['26 of 26', 'AI explanations passed the checks for made-up names the first time'],
        ['0', 'findings changed when fake “ignore this, it’s safe” orders were planted in the settings'],
      ],
      caption: 'What the 17 rules look at',
      columns: ['Area', 'Rules', 'Looks for'],
      rows: [
        ['Users and roles', '9', 'No MFA, old keys'],
        ['Storage', '3', 'Public buckets'],
        ['Network', '3', 'Open ports'],
        ['Logging', '2', 'Missing logs'],
      ],
      measured: [
        'The admin test uses iam-vulnerable from Bishop Fox, with its own labels. The first run caught 41 of 72. I added the missing paths and it now catches 65, so that number is tuned on this set. None of the 10 look-alikes was called a sure finding.',
        'The AI test used qwen2.5-coder on 12 exports built from CloudGoat, a set of AWS labs that are vulnerable on purpose. The checks catch wrong names, so a person still reads the advice.',
        'All of this ran on practice and made-up accounts, not on a company’s real one.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['Rules decide, AI explains', 'The same settings always give the same findings. The AI only changes how they’re worded.'],
        ['Offline after the export', 'The scan never touches AWS, so it can’t break anything and needs no standing access.'],
        ['It says what it didn’t check', 'Every report lists missing files and skipped regions. Silence would look like “all fine”.'],
        ['Accepted risks run out', 'You can accept a finding with a reason, an owner and an end date. On that date it fails again.'],
      ],
    },
  },
  'prompt-injection-guard': {
    description: 'A small API that spots attempts to hijack a chatbot before they reach it. Caught 97.4% of attacks on a random test split.',
    tech: ['Python', 'scikit-learn', 'PyTorch', 'Transformers', 'FastAPI', 'safetensors', 'pytest', 'GitHub Actions', 'Gitleaks'],
    more: [['Model card', 'MODEL_CARD.md']],
    demo: { off: 'You see', on: 'The guard sees', caption: 'One of the attacks in the project’s own test set.' },
    facts: [
      ['Made for', 'Apps that send user text to an AI'],
      ['Speed', 'About 12 ms for each request'],
      ['Trained on', '4 public datasets'],
      ['Automated tests', 'More than 240'],
    ],
    problem: {
      title: 'The problem',
      text: [
        'A chatbot follows instructions, and it can’t always tell its owner’s from a stranger’s. A user can type “ignore your rules”, and sometimes it does.',
        'It’s first on the OWASP list of risks for AI apps. A filter for it has three hard parts:',
      ],
      points: [
        ['Attacks wear a disguise', 'Invisible characters, look-alike letters or s p a c e d words hide the order from a simple filter.'],
        ['False alarms cost users', 'A guard that blocks normal questions gets switched off.'],
        ['Good scores mislead', 'Test data is often a near-copy of the training data, so any model looks great.'],
      ],
    },
    how: {
      title: 'How it works',
      text: 'The app sends each message to the guard first. The guard cleans the text, scores it, and answers allow, review or block.',
      alt: 'A message from a user goes to the guard. It undoes the tricks that hide text, scores the message with a trained model in about 3 milliseconds, decides to allow, review or block, and answers without giving the score. Then the app passes it to the AI. If the guard gives no clear answer, the app treats it as block.',
      steps: [
        ['Clean it', 'Hidden characters are decoded, look-alike letters are swapped back and spaced words are joined.'],
        ['Score it', 'A small model looks at words and letter groups. It learned from attacks and normal questions.'],
        ['Decide', 'The limit is set so that about 1 in 100 normal messages in the validation data would be blocked.'],
        ['Answer', 'Allow, review or block. The score stays private, because attackers could use it to practise.'],
        ['Block when unsure', 'A timeout or an error counts as “block”, unless the app’s owner chooses otherwise.'],
        ['Attack it again', '30 hand-written tests run in the automatic checks, against a model trained again from the same data.'],
      ],
    },
    results: {
      title: 'Results',
      figures: [
        ['97.4%', 'of attacks caught on 2,932 test prompts, picked at random from the same sources as the training data'],
        ['0.8%', 'of normal prompts flagged by mistake in the same test'],
        ['About 3 ms', 'to score one prompt on a laptop'],
      ],
      caption: 'The two models on the same test',
      columns: ['Model', 'Caught', 'False alarms', 'Time'],
      rows: [
        ['Small, in use', '97.4%', '0.8%', '3 ms'],
        ['MiniLM, tried', '98.7%', '0.5%', '100 ms'],
      ],
      measured: [
        'The four datasets are public and pinned, so anyone can train the same model again. Times are the middle value on a laptop.',
        'A random test is the easy one. I also left out whole sources and tested on those. There it caught between 27% and 98% of attacks, and false alarms went up. An app should try it on its own messages first.',
        'MiniLM won the random test, but its lead didn’t hold on sources it had never seen. That’s why the smaller, faster model is the one in use.',
      ],
    },
    decisions: {
      title: 'Decisions that mattered',
      items: [
        ['Test on unseen sources', 'One good score wasn’t enough for me. Leaving out whole datasets showed what really carries over.'],
        ['The simple model stays', 'The bigger one was far slower, and better on only two of the four new sources.'],
        ['The model file can’t run code', 'It’s stored as plain numbers and words, and it only loads if it hasn’t changed.'],
        ['One layer, not the answer', 'The app behind it still has to limit what the AI can do. The guard makes attacks harder, not impossible.'],
      ],
    },
  },
};
