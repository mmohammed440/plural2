import { PatientStatus, STATUS_CONFIG } from '@/types/hms';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: PatientStatus;
  showIndicator?: boolean;
  className?: string;
}

export function StatusBadge({ status, showIndicator = true, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.bgColor,
        config.color
      )}>
        {config.label}
      </span>
      {showIndicator && (
        <span className={cn(
          'w-2 h-2 rounded-full',
          status === 'seen_doctor' ? 'bg-green-500' :
          status === 'processing' ? 'bg-blue-500' :
          status === 'not_arrived' ? 'bg-red-500' :
          status === 'awaiting_vitals' ? 'bg-yellow-500' :
          status === 'awaiting_doctor' ? 'bg-orange-500' :
          status === 'admitted_to_ward' ? 'bg-purple-500' :
          'bg-indigo-500'
        )} />
      )}
    </div>
  );
}
