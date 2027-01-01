import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4 mb-8 text-muted">
        The page you are looking for does not exist.
      </p>
      <ButtonLink href="/">Go back home</ButtonLink>
    </main>
  );
}