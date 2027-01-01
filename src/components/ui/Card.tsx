type CardProps = {
  children: React.ReactNode;
};

export function Card({ children }: CardProps) {
  return (
    <article className="rounded-card border border-slate-200 bg-white p-6">
      {children}
    </article>
  );
}