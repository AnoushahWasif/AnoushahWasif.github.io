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
};
