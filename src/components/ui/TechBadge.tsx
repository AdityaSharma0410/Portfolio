"use client";

interface TechBadgeProps {
  name: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  icon?: string;
}

export default function TechBadge({
  name,
  color,
  size = "sm",
  icon,
}: TechBadgeProps) {
  const sizeClasses = {
    sm: "px-2.5 py-1 text-xs",
    md: "px-3 py-1.5 text-xs",
    lg: "px-4 py-2 text-sm",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200 hover:scale-105 ${sizeClasses[size]}`}
      style={{
        backgroundColor: color ? `${color}15` : undefined,
        color: color || undefined,
        border: `1px solid ${color ? `${color}30` : "var(--border)"}`,
      }}
    >
      {icon && (
        <img
          src={icon}
          alt={name}
          className="w-3.5 h-3.5"
          loading="lazy"
        />
      )}
      {name}
    </span>
  );
}
