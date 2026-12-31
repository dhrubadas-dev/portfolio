type SectionHeadingProps = {
  id: string;
  index: string;
  title: string;
  description?: string;
};

const SectionHeading = ({
  id,
  index,
  title,
  description,
}: SectionHeadingProps) => {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
        {index}
      </p>
      <h2
        id={id}
        className="mt-3 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base/7 text-pretty text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
