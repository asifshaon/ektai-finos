import type { ReactNode } from "react";

export function AppLink({
  to,
  className,
  children,
}: {
  to: string;
  className?: string;
  children: ReactNode;
}) {
  const href = to === "/" ? "/" : `/apps/${to}`;
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
