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
};
