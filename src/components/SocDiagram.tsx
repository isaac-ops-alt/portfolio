import type { CSSProperties } from "react";

// How the SOC lab fits together. Drawn twice so labels stay readable: a wide
// version, and a tall one for phones. Both are described once, in text, by the
// figure caption, and hidden from assistive tech.

const step = (i: number) => ({ "data-step": "", style: { "--i": i } as CSSProperties });

function Node({ x, y, w, h = 60, title, sub }: { x: number; y: number; w: number; h?: number; title: string; sub?: string }) {
  return (
    <>
      <rect className="d-node" x={x} y={y} width={w} height={h} />
      <text x={x + 16} y={y + (sub ? h / 2 - 4 : h / 2 + 5)} fontSize="16" fontWeight="600">
        {title}
      </text>
      {sub && (
        <text className="d-sub" x={x + 16} y={y + h / 2 + 16} fontSize="12">
          {sub}
        </text>
      )}
    </>
  );
}

// A connection: the line, its arrowhead, and a slow pulse in the direction data moves.
function Wire({ d, marker }: { d: string; marker: string }) {
  return (
    <>
      <path className="d-wire" d={d} markerEnd={`url(#${marker})`} />
      <path className="d-flow" d={d} />
    </>
  );
}

const Arrowhead = ({ id }: { id: string }) => (
  <defs>
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1 1 9 5 1 9" fill="none" stroke="#c1b4fa" strokeWidth="1.75" />
    </marker>
  </defs>
);

export default function SocDiagram() {
  return (
    <figure>
      <div className="diagram tone-ink p-3 sm:p-8 lg:p-10">
        <svg viewBox="0 0 1120 480" className="hidden h-auto w-full md:block" aria-hidden>
          <Arrowhead id="soc-a" />
          <g {...step(0)}>
            <rect className="d-zone" x="1" y="40" width="258" height="264" />
            <text className="d-note" x="24" y="74" fontSize="13">
              WINDOWS 11 LAPTOP
            </text>
            <Node x={24} y={96} w={212} title="Sysmon" sub="process + network logs" />
            <Node x={24} y={212} w={212} h={68} title="Wazuh Agent" sub="sends events" />
            <Wire d="M130 156V211" marker="soc-a" />
          </g>
          <g {...step(1)}>
            <Wire d="M236 246H479" marker="soc-a" />
            <text className="d-note" x="348" y="222" fontSize="13" textAnchor="middle">
              WIREGUARD
            </text>
            <text className="d-sub" x="348" y="276" fontSize="12" textAnchor="middle">
              encrypted tunnel
            </text>
          </g>
          <g {...step(2)}>
            <rect className="d-zone" x="440" y="40" width="679" height="439" />
            <text className="d-note" x="480" y="74" fontSize="13">
              UBUNTU SERVER, CLOUD
            </text>
            <text className="d-sub" x="1096" y="74" fontSize="12" textAnchor="end">
              also monitors itself
            </text>
            <Node x={480} y={212} w={172} h={68} title="Wazuh Manager" sub="rules + alerts" />
          </g>
          <g {...step(3)}>
            <Wire d="M652 246H705" marker="soc-a" />
            <Node x={706} y={212} w={150} h={68} title="Indexer" sub="stores alerts" />
          </g>
          <g {...step(4)}>
            <Wire d="M856 246H909" marker="soc-a" />
            <Node x={910} y={212} w={186} h={68} title="Analyst Dashboard" sub="VPN only" />
          </g>
          <g {...step(5)}>
            <rect className="d-zone" x="1" y="390" width="258" height="66" strokeDasharray="5 5" />
            <text x="24" y="419" fontSize="16" fontWeight="600">
              Internet
            </text>
            <text className="d-sub" x="24" y="440" fontSize="12">
              SSH login attempts
            </text>
            <Wire d="M259 423H479" marker="soc-a" />
            <Node x={480} y={390} w={172} h={66} title="UFW firewall" sub="default deny" />
            <Wire d="M652 423H705" marker="soc-a" />
            <Node x={706} y={390} w={150} h={66} title="SSH" sub="keys only" />
            <Wire d="M781 390V324H626V281" marker="soc-a" />
            <text className="d-sub" x="796" y="352" fontSize="12">
              login events
            </text>
          </g>
          <g {...step(6)}>
            <Wire d="M506 280V389" marker="soc-a" />
            <text className="d-note" x="522" y="352" fontSize="12">
              ACTIVE RESPONSE
            </text>
            <text className="d-sub" x="522" y="370" fontSize="12">
              blocks for 300 s
            </text>
          </g>
        </svg>

        <svg viewBox="0 0 320 800" className="mx-auto h-auto w-full max-w-sm md:hidden" aria-hidden>
          <Arrowhead id="soc-b" />
          <g {...step(0)}>
            <rect className="d-zone" x="1" y="1" width="318" height="204" />
            <text className="d-note" x="20" y="30" fontSize="12">
              WINDOWS 11 LAPTOP
            </text>
            <Node x={20} y={46} w={280} title="Sysmon" sub="process + network logs" />
            <Node x={20} y={130} w={280} title="Wazuh Agent" sub="sends events" />
            <Wire d="M264 106V129" marker="soc-b" />
          </g>
          <g {...step(1)}>
            <Wire d="M264 190V325" marker="soc-b" />
            <text className="d-note" x="250" y="232" fontSize="12" textAnchor="end">
              WIREGUARD
            </text>
            <text className="d-sub" x="250" y="249" fontSize="12" textAnchor="end">
              encrypted tunnel
            </text>
          </g>
          <g {...step(2)}>
            <rect className="d-zone" x="1" y="276" width="318" height="426" />
            <text className="d-note" x="20" y="306" fontSize="12">
              UBUNTU SERVER, CLOUD
            </text>
            <Node x={20} y={326} w={280} title="Wazuh Manager" sub="rules + alerts" />
          </g>
          <g {...step(3)}>
            <Wire d="M264 386V411" marker="soc-b" />
            <Node x={108} y={412} w={192} title="Indexer" sub="stores alerts" />
          </g>
          <g {...step(4)}>
            <Wire d="M264 472V497" marker="soc-b" />
            <Node x={108} y={498} w={192} title="Analyst Dashboard" sub="VPN only" />
          </g>
          <g {...step(5)}>
            <Wire d="M54 386V621" marker="soc-b" />
            <text className="d-note" x="70" y="588" fontSize="12">
              ACTIVE RESPONSE
            </text>
            <text className="d-sub" x="70" y="605" fontSize="12">
              blocks for 300 s
            </text>
            <Node x={20} y={622} w={280} title="UFW firewall" sub="default deny, SSH keys only" />
          </g>
          <g {...step(6)}>
            <Wire d="M160 738V683" marker="soc-b" />
            <rect className="d-zone" x="1" y="738" width="318" height="60" strokeDasharray="5 5" />
            <text x="20" y="764" fontSize="16" fontWeight="600">
              Internet
            </text>
            <text className="d-sub" x="20" y="784" fontSize="12">
              SSH login attempts
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-4 max-w-3xl text-muted">
        Sysmon and the Wazuh Agent on my Windows laptop send events through an encrypted WireGuard tunnel to the Wazuh
        Manager in the cloud. The Indexer stores the alerts and the Analyst Dashboard shows them. When rule 5712 detects
        SSH brute force, the Manager tells the firewall to block that source for five minutes.
      </figcaption>
    </figure>
  );
}
