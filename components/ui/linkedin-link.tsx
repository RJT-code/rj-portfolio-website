export function LinkedInLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "text-link size-11 shrink-0 rounded-full border border-(--line) hover:border-(--accent)" : undefined}
      href="https://www.linkedin.com/in/rj-tolibas/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={compact ? "RJ B. Tolibas on LinkedIn (opens in a new tab)" : undefined}
    >
      <span className="inline-flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.213c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.225 2.4 3.933c0 .694.521 1.248 1.327 1.248zm4.908 8.213V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.4V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.164 1.193v.025h-.016a5.5 5.5 0 0 1 .016-.025V6.17h-2.4c.03.678 0 7.225 0 7.225z" />
        </svg>
        {!compact && <>View LinkedIn profile<span className="sr-only"> (opens in a new tab)</span></>}
      </span>
    </a>
  );
}
