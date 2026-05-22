import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  color: string;
  rotation?: string;
  className?: string;
}

export default function FloatingCard({
  icon: Icon,
  label,
  color,
  rotation = "",
  className = "",
}: Props) {
  return (
    <div
      className={`
        absolute
        flex
        items-center
        gap-4
        px-12
        py-6
        rounded-[34px]
        text-white
        shadow-[0_18px_40px_rgba(0,0,0,0.18)]
        z-30
        transition-all
        duration-300
        ${color}
        ${rotation}
        ${className}
      `}
    >
      <Icon
        size={34}
        strokeWidth={2.3}
      />

      <span
        className="
          font-semibold
          text-[58px]
          leading-none
          whitespace-nowrap
        "
      >
        {label}
      </span>
    </div>
  );
}