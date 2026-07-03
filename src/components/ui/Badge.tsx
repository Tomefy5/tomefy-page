type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "accent" | "muted";
  className?: string;
};

const variants = {
  default: "border-border-glass text-text-tertiary hover:border-text-tertiary/40 hover:text-text-secondary transition-colors duration-200",
  accent: "border-accent/20 text-accent hover:border-accent/50 hover:text-accent-hover transition-colors duration-200",
  muted: "border-border-secondary text-text-tertiary hover:border-text-tertiary/40 hover:text-text-secondary transition-colors duration-200",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`caption inline-flex cursor-default items-center rounded-full border px-3 py-1 font-medium tracking-wider ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
