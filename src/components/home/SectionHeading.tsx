type SectionHeadingProps = {
  step: string;
  title: string;
  hint?: string;
};

export default function SectionHeading({
  step,
  title,
  hint,
}: SectionHeadingProps) {
  return (
    <div className="mb-4">
      <p className="text-[9px] font-semibold tracking-[0.16em] text-accent">
        {step}
      </p>
      <div className="mt-1 flex items-center justify-between gap-3">
        <h3 className="font-display text-[23px] leading-tight text-ink">
          {title}
        </h3>
        {hint && (
          <span className="text-right text-[9px] text-muted">{hint}</span>
        )}
      </div>
    </div>
  );
}
