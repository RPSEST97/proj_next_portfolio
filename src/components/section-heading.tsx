type SectionHeadingProps = {
  index: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ index, title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="mono-label">{index}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 text-muted-foreground leading-7">{intro}</p>
      ) : null}
      <div className="section-rule" />
    </div>
  );
}
