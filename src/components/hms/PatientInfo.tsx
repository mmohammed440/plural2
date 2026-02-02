import { Patient } from '@/types/hms';
import { PatientAvatar } from './PatientAvatar';
import { cn } from '@/lib/utils';

interface PatientInfoProps {
  patient: Patient;
  showNewBadge?: boolean;
  showDetails?: boolean;
  className?: string;
}

export function PatientInfo({ patient, showNewBadge = true, showDetails = true, className }: PatientInfoProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <PatientAvatar patient={patient} showNewBadge={showNewBadge} />
      <div className="flex flex-col">
        <span className="font-medium text-foreground">
          {patient.firstName} {patient.lastName}
        </span>
        {showDetails && (
          <span className="text-xs text-muted-foreground">
            {patient.patientId} • {patient.gender === 'male' ? 'Male' : 'Female'}
          </span>
        )}
      </div>
    </div>
  );
}
