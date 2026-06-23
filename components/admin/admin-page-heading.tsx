type AdminPageHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function AdminPageHeading({
  eyebrow,
  title,
  description,
}: AdminPageHeadingProps) {
  return (
    <div className="mb-6">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase text-moss">{eyebrow}</p>
      ) : null}
      <h1 className="mt-2 text-3xl font-semibold text-charcoal">{title}</h1>
      {description ? (
        <p className="mt-3 max-w-3xl text-sm leading-6 text-stone">{description}</p>
      ) : null}
    </div>
  );
}
