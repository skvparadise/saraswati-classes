import { Info } from 'lucide-react';

interface PlaceholderNoticeProps {
  title?: string;
  description: string;
  className?: string;
}

export function PlaceholderNotice({
  title = 'Sample Content Notice',
  description,
  className = '',
}: PlaceholderNoticeProps) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-lg border border-[#DCE3EE] bg-[#EFF3F9] px-4 py-3.5 text-sm text-[#172033] ${className}`}
    >
      <Info
        className="mt-0.5 h-4 w-4 shrink-0 text-[#2459A6]"
        strokeWidth={2}
        aria-hidden="true"
      />
      <p className="leading-relaxed text-[#36445C]">
        <span className="font-semibold text-[#173B72]">{title}: </span>
        {description}
      </p>
    </div>
  );
}
