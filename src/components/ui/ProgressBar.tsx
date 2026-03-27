"use client";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-body text-text-muted">
          Step {current} of {total}
        </span>
        <span className="text-sm font-body text-primary">{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-dark-border rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out glow-gold"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
