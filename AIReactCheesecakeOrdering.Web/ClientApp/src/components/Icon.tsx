type IconName = 'cake' | 'arrow' | 'chevron' | 'sparkle' | 'check' | 'calendar' | 'menu' | 'back';
const paths: Record<IconName, React.ReactNode> = {
  cake: <><path d="M3 15 12 9l9 4v6H3z"/><path d="m3 15 18-2M3 18h18M12 9V6m0-4c-3 3-1 4 0 4s3-1 0-4Z"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  back: <><path d="M20 12H5m6-6-6 6 6 6"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  sparkle: <><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
};
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
