interface RedFlagBadgeProps {
  label: string;
}

export default function RedFlagBadge({ label }: RedFlagBadgeProps) {
  return <span className="red-flag-badge">{label}</span>;
}