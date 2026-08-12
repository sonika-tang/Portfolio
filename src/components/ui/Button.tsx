import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "text";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-300 ease-editorial focus-ring disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid: "rounded-full bg-ink text-paper hover:bg-ink-2",
  outline: "rounded-full border border-line-2 text-ink hover:bg-paper-2",
  text: "text-ink hover:text-ink-2 underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.9rem]",
  md: "h-11 px-6 text-[0.95rem]",
};

interface Common {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = Common & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "solid", size = "md", className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(base, variants[variant], variant !== "text" && sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
);
Button.displayName = "Button";

interface LinkButtonProps extends Common {
  to?: string;
  href?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function LinkButton({
  variant = "solid",
  size = "md",
  className,
  children,
  to,
  href,
  external,
  ariaLabel,
}: LinkButtonProps) {
  const cls = cn(base, variants[variant], variant !== "text" && sizes[size], className);
  if (to)
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  return (
    <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
