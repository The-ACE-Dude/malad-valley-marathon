interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  goldAccent?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  centered = false,
  goldAccent = true,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {goldAccent && (
        <div
          className={`w-12 h-1 bg-[#E8A835] rounded mb-3 ${
            centered ? "mx-auto" : ""
          }`}
        />
      )}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg mt-2 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
