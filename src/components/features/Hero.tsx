import { ButtonLink } from "@/components/ui/ButtonLink";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="max-w-2xl text-4xl font-bold md:text-5xl">
        Learn to build for the web
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Practical courses for new developers.
      </p>
      <div className="mt-8">
        <ButtonLink href="#courses">Browse courses</ButtonLink>
      </div>
    </section>
  );
}