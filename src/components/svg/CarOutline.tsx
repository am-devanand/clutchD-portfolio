"use client";

interface CarOutlineProps {
  className?: string;
}

export function CarOutline({ className = "" }: CarOutlineProps) {
  return (
    <svg
      viewBox="0 0 200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M30 80 L50 55 L150 55 L170 80 L185 80 C190 80 195 85 195 90 L195 95 C195 100 190 100 185 100 L175 100 C170 100 170 95 165 95 L160 95 C155 95 155 100 150 100 L50 100 C45 100 45 95 40 95 L35 95 C30 95 30 100 25 100 L15 100 C10 100 5 100 5 95 L5 90 C5 85 10 80 15 80 L30 80 Z"
        stroke="currentColor"
        strokeWidth={1.5}
        className="text-primary/40"
        fill="none"
      />
      <circle cx={55} cy={85} r={10} stroke="currentColor" strokeWidth={1.5} className="text-primary/40" fill="none" />
      <circle cx={145} cy={85} r={10} stroke="currentColor" strokeWidth={1.5} className="text-primary/40" fill="none" />
      <line x1={70} y1={65} x2={130} y2={65} stroke="currentColor" strokeWidth={1} className="text-primary/20" />
      <line x1={80} y1={55} x2={120} y2={55} stroke="currentColor" strokeWidth={1} className="text-primary/20" />
    </svg>
  );
}
