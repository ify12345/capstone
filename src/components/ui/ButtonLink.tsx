import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className="inline-block rounded-card bg-primary px-5 py-3 font-medium text-white hover:bg-primary-dark"
    >
      {children}
    </Link>
  );
}