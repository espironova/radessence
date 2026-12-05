export function SectionHeading({
  eyebrow,
  title,
  center,
  dark,
}: {
  eyebrow: string;
  title: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : ""}>
      <p className={`eyebrow ${dark ? "!text-gold-soft" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-4 font-display text-4xl sm:text-5xl ${dark ? "text-ivory" : "text-forest"}`}>{title}</h2>
      <div className={`gold-rule mt-6 max-w-48 text-[10px] ${center ? "mx-auto" : ""}`}>◆</div>
    </div>
  );
}
