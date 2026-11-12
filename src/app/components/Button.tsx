import Link from "next/link";
import { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}

function Button({ href, children, variant = "primary" }: CTAButtonProps) {
  return <Link href={href}>{children}</Link>;
}

export default Button;
