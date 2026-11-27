/** Remounts on every navigation, so the CSS fade replays without waiting for JS. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
