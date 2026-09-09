import { SITE_CONTAINER } from "@/lib/layout";

export function PageContainer({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`${SITE_CONTAINER} ${className}`}>{children}</div>;
}
