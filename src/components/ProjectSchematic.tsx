export default function GhostDataPipelineDiagram() {
  return (
    <div className="w-full h-full bg-[#0B0E11] text-[#F8F8F6] architectural-blueprint-dark flex flex-col justify-between p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#F8F8F6]/65 border-b border-white/10 pb-3">
        <span>Evidence-Processing Pipeline · Python Standard Library</span>
        <span className="text-[#C8923A]">HackerRank Orchestrate · Oct 2026</span>
      </div>

      <svg
        viewBox="0 0 760 310"
        className="w-full h-auto my-auto py-3"
        role="img"
        aria-label="Architecture diagram of Ghost Data Still Exists showing Finding, Remediation, and Verification phases outputting COMPLETE, INCOMPLETE, and NOT_APPLICABLE CSV statuses"
      >
        {/* Input Corpus */}
        <rect
          x="16"
          y="74"
          width="144"
          height="156"
          rx="6"
          fill="#12181E"
          stroke="#136F52"
          strokeWidth="1.5"
        />
        <text x="30" y="102" fill="#4ADEB2" fontSize="10" fontFamily="JetBrains Mono, monospace">
          INPUT CORPUS
        </text>
        <text x="30" y="128" fill="#F8F8F6" fontSize="14" fontFamily="Outfit, sans-serif" fontWeight="600">
          94 Evidence Files
        </text>
        <text x="30" y="154" fill="#9BA6AF" fontSize="11" fontFamily="Manrope, sans-serif">
          Temporal records
        </text>
        <text x="30" y="174" fill="#9BA6AF" fontSize="11" fontFamily="Manrope, sans-serif">
          Account mapping
        </text>
        <text x="30" y="206" fill="#C8923A" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          518 eval cases
        </text>

        <line x1="160" y1="152" x2="206" y2="152" stroke="#C8923A" strokeWidth="2" />
        <polygon points="206,147 216,152 206,157" fill="#C8923A" />

        {/* Orchestration Stages */}
        <rect
          x="216"
          y="24"
          width="304"
          height="256"
          rx="6"
          fill="#10151A"
          stroke="rgba(248,248,246,0.18)"
          strokeWidth="1.25"
        />
        <text x="234" y="50" fill="#C8923A" fontSize="10" fontFamily="JetBrains Mono, monospace">
          ORCHESTRATION LIFECYCLE (STAGES 2–8)
        </text>

        <rect x="234" y="66" width="268" height="54" rx="4" fill="#161D24" stroke="#136F52" strokeWidth="1" />
        <text x="248" y="88" fill="#F8F8F6" fontSize="12.5" fontFamily="Outfit, sans-serif" fontWeight="600">
          01. Finding Phase
        </text>
        <text x="248" y="107" fill="#9BA6AF" fontSize="10.5" fontFamily="Manrope, sans-serif">
          Identify account-specific residual data evidence
        </text>

        <rect x="234" y="134" width="268" height="54" rx="4" fill="#161D24" stroke="#136F52" strokeWidth="1" />
        <text x="248" y="156" fill="#F8F8F6" fontSize="12.5" fontFamily="Outfit, sans-serif" fontWeight="600">
          02. Remediation Phase
        </text>
        <text x="248" y="175" fill="#9BA6AF" fontSize="10.5" fontFamily="Manrope, sans-serif">
          Evaluate temporal evidence transitions &amp; coverage
        </text>

        <rect x="234" y="202" width="268" height="54" rx="4" fill="#161D24" stroke="#C8923A" strokeWidth="1" />
        <text x="248" y="224" fill="#F8F8F6" fontSize="12.5" fontFamily="Outfit, sans-serif" fontWeight="600">
          03. Verification Phase
        </text>
        <text x="248" y="243" fill="#9BA6AF" fontSize="10.5" fontFamily="Manrope, sans-serif">
          Validate CSV contract · 57 automated tests passed
        </text>

        <line x1="520" y1="152" x2="568" y2="152" stroke="#C8923A" strokeWidth="2" />
        <polygon points="568,147 578,152 568,157" fill="#C8923A" />

        {/* Output Statuses */}
        <rect
          x="578"
          y="54"
          width="166"
          height="196"
          rx="6"
          fill="#12181E"
          stroke="#136F52"
          strokeWidth="1.5"
        />
        <text x="592" y="82" fill="#4ADEB2" fontSize="10" fontFamily="JetBrains Mono, monospace">
          VALIDATED CSV
        </text>

        <rect x="592" y="98" width="138" height="34" rx="4" fill="#136F52" fillOpacity="0.32" stroke="#136F52" />
        <text x="604" y="119" fill="#F8F8F6" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          COMPLETE
        </text>

        <rect x="592" y="144" width="138" height="34" rx="4" fill="#C8923A" fillOpacity="0.22" stroke="#C8923A" />
        <text x="604" y="165" fill="#F8F8F6" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          INCOMPLETE
        </text>

        <rect x="592" y="190" width="138" height="34" rx="4" fill="#1D252C" stroke="rgba(248,248,246,0.24)" />
        <text x="604" y="211" fill="#CBD4DC" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          NOT_APPLICABLE
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#F8F8F6]/60 border-t border-white/10 pt-3">
        <span>Illustrative evidence-processing architecture diagram</span>
        <span className="text-[#4ADEB2]">57 / 57 Suite Checks Verified</span>
      </div>
    </div>
  );
}
