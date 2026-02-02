import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Patient } from '@/types/hms';
import { cn } from '@/lib/utils';

interface PatientAvatarProps {
  patient: Patient;
  showNewBadge?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function PatientAvatar({ patient, showNewBadge = false, size = 'md', className }: PatientAvatarProps) {
  const initials = `${patient.firstName[0]}${patient.lastName[0]}`.toUpperCase();
  
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  return (
    <div className={cn('relative', className)}>
      <Avatar className={sizeClasses[size]}>
        <AvatarImage src={patient.avatar} alt={`${patient.firstName} ${patient.lastName}`} />
        <AvatarFallback className="bg-primary/10 text-primary font-medium">
          {initials}
        </AvatarFallback>
      </Avatar>
      {showNewBadge && patient.isNewPatient && (
        <Badge 
          className="absolute -top-1 -right-1 h-4 px-1 text-[10px] bg-green-500 hover:bg-green-500"
        >
          New
        </Badge>
      )}
    </div>
  );
}
