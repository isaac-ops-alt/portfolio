// Hybrid Cloud SOC Lab. Every figure and rule number here comes from the public
// repository (github.com/isaac-ops-alt/soc-lab). Deliberately left out: server
// and VPN addresses, hostnames, key fingerprints and anything about the networks
// I was connected to.

import type { Project } from "./work";

const repo = "https://github.com/isaac-ops-alt/soc-lab";

export const socLab: Project = {
  slug: "hybrid-cloud-soc-lab",
  category: "Cybersecurity · Security Operations",
  title: "Hybrid Cloud SOC Lab",
  status: "Completed",
  period: "November – December 2026",
  tags: ["Wazuh SIEM", "WireGuard", "Sysmon", "Detection Engineering", "Incident Response"],
  summary:
    "Built a hybrid cloud security operations lab connecting a Windows endpoint to a hardened Ubuntu server through WireGuard. Investigated real SSH brute-force activity, developed custom detection rules and validated automated firewall responses.",
  cta: "Explore case study",
  seo: {
    title: "Hybrid Cloud SOC Lab — Wazuh SIEM | Isaac Mvodo",
    description:
      "A practical cybersecurity project demonstrating cloud-based security monitoring, custom Wazuh detection rules, real SSH incident investigation and automated firewall response.",
  },
  opening: {
    question: "Ten failed logins. Why did nothing join them up?",
    answer:
      "My SIEM recorded every one and never said they belonged together. Collecting logs and detecting an attack turned out to be two different jobs, and the second one was mine.",
    setting: "A personal project on infrastructure I own. The brute-force incident was real. The later tests were my own.",
  },
  metrics: [
    { value: "£12.72", label: "Initial monthly infrastructure cost, including VAT" },
    { value: "21", label: "Security alerts from one external source" },
    { value: "2", label: "Documented incident investigations" },
    { value: "5 min", label: "Configured automatic firewall block" },
  ],
  video: {
    src: "/video/soc-lab.mp4",
    poster: "/video/soc-lab.webp",
    title: "The same test in 18 silent seconds: eight failed logins, one encrypted tunnel, one level 10 alert.",
    description:
      "Animated diagram. A Windows 11 laptop fails to sign in eight times as soclab-fake. Each failure becomes a log entry, is locked, and travels through an encrypted WireGuard tunnel to Wazuh on a cloud server. Wazuh lists all eight, then groups them into a single level 10 alert: repeated failed Windows logins.",
  },
  diagram: "soc-lab",
  overview: [
    { label: "My role", value: "Designed, built, tested and documented it on my own" },
    { label: "Period", value: "November – December 2026" },
    { label: "SIEM", value: "Wazuh 4.14.10 on Ubuntu Server 24.04 LTS" },
    { label: "Monitored", value: "One Windows 11 laptop, plus the server itself" },
  ],
  methodology: [],
  evidence: [],
  chapters: [
    {
      id: "challenge",
      title: "The challenge",
      blocks: [
        {
          type: "p",
          text: "My laptop has 8 GB of RAM, soldered in. Wazuh needs 4 to 8 GB on its own, so running a SIEM, a monitored Windows system and an attack machine side by side wasn't practical.",
        },
        {
          type: "p",
          text: "I didn't buy new hardware. I moved the heavy part, the SIEM, to a cloud server and kept my laptop as the monitored endpoint. The server cost £12.72 a month including VAT when I started.",
        },
      ],
    },
    {
      id: "architecture",
      title: "Architecture and infrastructure",
      intro:
        "Only two things on the server answer the internet: SSH, which accepts keys only, and the WireGuard tunnel. Everything belonging to Wazuh sits behind that tunnel or stays local to the server.",
      blocks: [
        {
          type: "specs",
          groups: [
            {
              title: "Cloud server",
              items: ["OVHcloud VPS", "Ubuntu Server 24.04 LTS", "6 virtual CPU cores", "12 GB RAM", "100 GB NVMe storage"],
            },
            {
              title: "Security monitoring",
              items: ["Wazuh 4.14.10", "Wazuh Manager", "Wazuh Indexer", "Wazuh Dashboard", "Filebeat"],
            },
            { title: "Endpoint", items: ["Windows 11", "Wazuh Agent", "Microsoft Sysmon"] },
            {
              title: "Network and access",
              items: [
                "WireGuard encrypted split tunnel",
                "SSH public-key authentication",
                "Password and root SSH login disabled",
                "UFW firewall, default deny",
                "Wazuh services restricted to the VPN",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "I checked the exposure from both sides. From the internet, the dashboard and agent ports were closed. Through the VPN, they were open.",
        },
        {
          type: "callout",
          label: "Scope",
          text: "The Ubuntu server monitors itself through Wazuh's local agent. There is no separate Linux endpoint in this lab.",
        },
      ],
    },
    {
      id: "detection",
      title: "Detection engineering",
      intro:
        "I set up monitoring for process creation, account discovery, encoded PowerShell, file changes and repeated failed logins, then ran a harmless test for each one and read what came back.",
      blocks: [
        {
          type: "table",
          caption: "Detection tests, 29 December 2026",
          head: ["Test", "Rule that fired", "ATT&CK", "Level"],
          rows: [
            ["whoami, account discovery", "100100, custom", "T1033", "5"],
            ["Encoded PowerShell command", "92057, built in", "T1059.001", "12"],
            ["File changed in a monitored folder", "550, built in", "T1565.001", "7"],
            ["Ten failed Windows logins", "60122, ten separate alerts", "Not correlated", "5"],
            ["The same ten logins, after my new rule", "100102, custom, fired once", "T1110", "10"],
          ],
        },
        {
          type: "p",
          text: "The fourth row is the one I learned most from. Ten failed logins produced ten level-5 alerts and nothing that said “someone is guessing a password”.",
        },
        {
          type: "p",
          text: "So I wrote rule 100102. It looks for eight failed logins against the same account within 120 seconds. I repeated the test and got one extra alert, at level 10.",
        },
        {
          type: "callout",
          label: "Why it matters",
          text: "An analyst with thousands of events can't open every failed login. One high-priority alert that explains the pattern is something they can act on. Ten small ones are easy to scroll past.",
        },
        {
          type: "callout",
          label: "What didn't fire",
          text: "I also wrote rule 100101 for encoded PowerShell. I haven't seen it fire: Wazuh's own rule 92057 caught the test instead. I kept mine for commands that 92057 might miss, but it is unproven.",
        },
      ],
    },
    {
      id: "ir-001",
      title: "Investigating a real SSH brute-force attempt",
      intro:
        "Within a day of the server going online, one external source generated 21 alerts in about two minutes. This wasn't a test.",
      tone: "ink",
      facts: [
        { label: "Report", value: "IR-001 · 20 November 2026" },
        { label: "Classification", value: "True positive. Unsuccessful SSH brute-force activity" },
        { label: "MITRE ATT&CK", value: "T1110 — Brute Force" },
      ],
      blocks: [
        {
          type: "timeline",
          label: "How I investigated it",
          steps: [
            {
              mark: "Detect",
              title: "Two rules, one pattern",
              body: "Rule 5710 flags a login attempt for a user that doesn't exist. Rule 5712 fires when eight of those arrive together. That second alert is what I opened.",
            },
            {
              mark: "Read",
              title: "I went through 15 of the 21 events",
              body: "Fourteen were rule 5710 and one was 5712. The usernames included www, library, anton and newadmin: a generic word list, not someone who knew my server.",
            },
            {
              mark: "Enrich",
              title: "The source was already known",
              body: "AbuseIPDB gave it a 100% abuse-confidence score, with 66 reports from 66 different reporters.",
            },
            {
              mark: "Test",
              title: "Did it get in?",
              body: "“It failed” is an assumption until it's checked. I searched for successful logins from that source and found none in the 24 hours I reviewed.",
            },
            {
              mark: "Question",
              title: "Then whose were the other two logins?",
              body: "The same window held two successful logins, one from an address I didn't recognise. I compared SSH key fingerprints, looked up who owned the network and checked my laptop's Windows Wi-Fi log for that time.",
            },
            {
              mark: "Close",
              title: "Both logins were mine",
              body: "Three independent sources agreed: the SIEM, the network registry and the laptop itself. I closed the incident with no unauthorised access found.",
            },
          ],
        },
        {
          type: "callout",
          label: "Limits of this review",
          text: "I reviewed one burst in detail. Rule 5712 fired 12 times across that 24-hour window, and I didn't investigate the sources of the others.",
        },
      ],
      link: { label: "Read the full IR-001 report", href: `${repo}/blob/main/incidents/IR-001-ssh-brute-force.md` },
    },
    {
      id: "active-response",
      title: "Automated incident response",
      intro:
        "After IR-001, I configured Wazuh Active Response to add a temporary firewall block whenever rule 5712 fires. In late December, I tested it by attacking my own server from my own laptop.",
      blocks: [
        {
          type: "timeline",
          label: "Controlled test, 29 December 2026",
          steps: [
            { mark: "Before", title: "Server reachable", body: "The VPN connection worked normally." },
            {
              mark: "Trigger",
              title: "Blocked after 13 attempts",
              body: "I sent SSH logins with made-up usernames until rule 5712 fired and the server stopped answering.",
            },
            { mark: "651", title: "Block confirmed", body: "Wazuh logged rule 651: the firewall had dropped the source." },
            { mark: "300 s", title: "Block held", body: "The configured duration is 300 seconds." },
            {
              mark: "652",
              title: "Block removed",
              body: "Wazuh logged rule 652 and the connection came back without me touching anything.",
            },
          ],
        },
        {
          type: "p",
          text: "I kept the block short on purpose. An automatic response can hit the wrong person, and five minutes limits the damage of a false positive. It also means this slows an attacker down. It doesn't stop a determined one.",
        },
        {
          type: "callout",
          label: "Test, not incident",
          text: "This was a December test against my own infrastructure. The November attack in IR-001 happened before automatic blocking existed.",
        },
      ],
    },
    {
      id: "ir-002",
      title: "When the monitoring system needed monitoring",
      intro:
        "In December my Wazuh dashboard was unavailable for about ten days before I noticed. It wasn't an attack. It was an availability incident caused by configuration.",
      facts: [
        { label: "Report", value: "IR-002 · December 2026" },
        { label: "Type", value: "Availability and configuration incident" },
        { label: "Restart counter", value: "168,373" },
      ],
      blocks: [
        {
          type: "p",
          text: "The status check said the service was active. The journal showed it crashing and restarting, again and again, because port 443 was already in use.",
        },
        {
          type: "p",
          text: "Another application on the same server had been published through Tailscale Serve, which took port 443 on one address. My dashboard was trying to listen on every address, so it could never start.",
        },
        {
          type: "list",
          title: "What I changed",
          items: [
            "Restricted the dashboard to its WireGuard address.",
            "Moved the other application to port 8443.",
            "Set the dashboard to start after WireGuard.",
            "Checked that the dashboard answered through the VPN, and which addresses each service was listening on.",
          ],
        },
        {
          type: "callout",
          label: "Still to verify",
          text: "The start order is configured, but I haven't tested recovery after a full reboot yet.",
        },
      ],
      link: { label: "Read the full IR-002 report", href: `${repo}/blob/main/incidents/IR-002-dashboard-outage.md` },
    },
  ],
  sections: [
    {
      title: "What I took from it",
      items: [
        "Collecting logs isn't detecting threats. Ten events only became a detection once a rule connected them.",
        "One source can mislead me. The unfamiliar login made sense only when the SIEM, the network registry and my laptop agreed.",
        "Every automatic response needs a plan for being wrong. Mine is a five-minute limit.",
        "A control I haven't tested is a guess. The failed-login gap and the working firewall block both came from testing.",
        "“Active” doesn't mean “working”. Security tools need availability checks like anything else.",
        "Writing down what failed made the project more useful, including the rule I haven't seen fire.",
        "8 GB of RAM and a small budget pushed me towards a better design than one big machine would have.",
      ],
    },
    {
      title: "Future work",
      items: [
        "Add isolated Linux endpoints.",
        "Monitor the dashboard's availability from somewhere independent.",
        "Expand detection coverage.",
        "Explore AI-assisted alert triage and investigation.",
        "Separate the SIEM further from other applications on the server.",
      ],
    },
  ],
  links: [{ label: "View on GitHub", href: repo }],
};
