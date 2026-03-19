type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={["section-spacing", className].filter(Boolean).join(" ")}>
      {children}
    </section>
  );
}
