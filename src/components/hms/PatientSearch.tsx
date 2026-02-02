import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Patient } from '@/types/hms';
import { Search, X } from 'lucide-react';
import { PatientInfo } from './PatientInfo';
import { cn } from '@/lib/utils';

interface PatientSearchProps {
  patients: Patient[];
  onSelect: (patient: Patient) => void;
  selectedPatient?: Patient | null;
  placeholder?: string;
  className?: string;
}

export function PatientSearch({ 
  patients, 
  onSelect, 
  selectedPatient,
  placeholder = 'Find patient',
  className 
}: PatientSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredPatients = patients.filter(patient => {
    const searchStr = `${patient.firstName} ${patient.lastName} ${patient.patientId}`.toLowerCase();
    return searchStr.includes(query.toLowerCase());
  });

  const handleSelect = (patient: Patient) => {
    onSelect(patient);
    setQuery('');
    setIsOpen(false);
  };

  const handleClear = () => {
    onSelect(null as unknown as Patient);
    setQuery('');
  };

  if (selectedPatient) {
    return (
      <div className={cn('relative', className)}>
        <div className="flex items-center justify-between p-2 border rounded-md bg-muted/50">
          <PatientInfo patient={selectedPatient} showNewBadge={false} />
          <button 
            onClick={handleClear}
            className="p-1 hover:bg-muted rounded"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative', className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="pl-9"
        />
      </div>
      
      {isOpen && query && filteredPatients.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-background border rounded-md shadow-lg max-h-60 overflow-auto">
          {filteredPatients.map((patient) => (
            <button
              key={patient.id}
              onClick={() => handleSelect(patient)}
              className="w-full p-2 text-left hover:bg-muted transition-colors"
            >
              <PatientInfo patient={patient} showNewBadge={false} showDetails={true} />
            </button>
          ))}
        </div>
      )}
      
      {isOpen && query && filteredPatients.length === 0 && (
        <div className="absolute z-50 w-full mt-1 bg-background border rounded-md shadow-lg p-4 text-center text-muted-foreground">
          No patients found
        </div>
      )}
    </div>
  );
}
