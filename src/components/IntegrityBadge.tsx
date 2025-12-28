'use client';

interface IntegrityBadgeProps {
  tabSwitches: number;
  className?: string;
}

export default function IntegrityBadge({ tabSwitches, className = '' }: IntegrityBadgeProps) {
  const getIntegrityData = () => {
    if (tabSwitches === 0) {
      return {
        level: 'Trusted',
        multiplier: '1.0x',
        color: 'bg-emerald-500',
        textColor: 'text-emerald-700',
        bgColor: 'bg-emerald-50',
        borderColor: 'border-emerald-200',
        description: 'No tab switches detected',
      };
    }
    if (tabSwitches <= 3) {
      return {
        level: 'Caution',
        multiplier: '0.8x',
        color: 'bg-amber-500',
        textColor: 'text-amber-700',
        bgColor: 'bg-amber-50',
        borderColor: 'border-amber-200',
        description: `${tabSwitches} tab switch${tabSwitches > 1 ? 'es' : ''} detected`,
      };
    }
    return {
      level: 'Flagged',
      multiplier: '0.5x',
      color: 'bg-red-500',
      textColor: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      description: `${tabSwitches} tab switches - potential AI assistance`,
    };
  };

  const data = getIntegrityData();

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${data.bgColor} ${data.borderColor} ${className}`}
    >
      <span className={`w-2 h-2 rounded-full ${data.color}`} />
      <span className={`text-sm font-medium ${data.textColor}`}>
        {data.level}
      </span>
      <span className={`text-xs ${data.textColor} opacity-75`}>
        ({data.multiplier})
      </span>
    </div>
  );
}
