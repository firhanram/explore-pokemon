import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";

const variantClassName: Record<ButtonVariant, string> = {
  primary: "bg-text-primary text-text-inverse hover:bg-text-primary/90",
  secondary: "border border-border bg-bg text-text-primary hover:bg-surface",
};

/** For links that look like a button, e.g. `<Link className={buttonClassName("secondary")}>`. */
export function buttonClassName(variant: ButtonVariant = "primary") {
  return `inline-flex w-fit items-center gap-2 rounded-md px-[18px] py-2.5 font-semibold text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0 ${variantClassName[variant]}`;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  icon?: ReactNode;
}

export function Button({
  variant = "primary",
  icon,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${buttonClassName(variant)} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
