import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold">
          Oxtech Courses
        </Link>
        <nav aria-label="Main">
          <Link href="/#courses" className="text-muted hover:text-ink">
            Courses
          </Link>
        </nav>
      </div>
    </header>
  );
}