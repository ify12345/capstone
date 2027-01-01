type BadgeProps = {
  children: React.ReactNode;
};

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary-dark">
      {children}
    </span>
  );
}