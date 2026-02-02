import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { X, ChevronRight } from 'lucide-react';
import { PatientSearch } from './PatientSearch';
import { 
  CreateAppointmentForm, 
  Patient, 
  AppointmentType, 
  RepeatOption,
  CLINICS,
  APPOINTMENT_TYPES,
  REPEAT_OPTIONS
} from '@/types/hms';
import { mockPatients } from '@/data/mockData';
import { format } from 'date-fns';

interface CreateAppointmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateAppointmentForm) => void;
  onCreateInvoice?: () => void;
  preselectedPatient?: Patient | null;
}

export function CreateAppointmentModal({ 
  open, 
  onOpenChange, 
  onSubmit,
  onCreateInvoice,
  preselectedPatient 
}: CreateAppointmentModalProps) {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(preselectedPatient || null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState('09:49 AM');
  const [clinic, setClinic] = useState('');
  const [title, setTitle] = useState('');
  const [appointmentType, setAppointmentType] = useState<AppointmentType>('walk_in');
  const [repeat, setRepeat] = useState<RepeatOption>('does_not_repeat');

  const handleSubmit = () => {
    if (!selectedPatient) return;
    
    // Parse time
    const [time, period] = selectedTime.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    const adjustedHours = period === 'PM' && hours !== 12 ? hours + 12 : hours;
    
    const scheduledTime = new Date(selectedDate);
    scheduledTime.setHours(adjustedHours, minutes);

    const formData: CreateAppointmentForm = {
      patientId: selectedPatient.id,
      clinic,
      title,
      appointmentType,
      scheduledTime,
      repeat,
    };
    
    onSubmit(formData);
    handleClose();
  };

  const handleClose = () => {
    setSelectedPatient(null);
    setSelectedDate(new Date());
    setSelectedTime('09:49 AM');
    setClinic('');
    setTitle('');
    setAppointmentType('walk_in');
    setRepeat('does_not_repeat');
    onOpenChange(false);
  };

  const handleSaveAndClose = () => {
    handleSubmit();
  };

  const handleCreateAppointment = () => {
    handleSubmit();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">Add new appointment</DialogTitle>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Patient Search */}
          <div className="space-y-2">
            <PatientSearch
              patients={mockPatients}
              onSelect={setSelectedPatient}
              selectedPatient={selectedPatient}
              placeholder="Find patient"
            />
          </div>

          {/* Clinic and Appointment Type */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Clinic</Label>
              <Select value={clinic} onValueChange={setClinic}>
                <SelectTrigger>
                  <SelectValue placeholder="Select clinic" />
                </SelectTrigger>
                <SelectContent>
                  {CLINICS.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Appointment type</Label>
              <Select 
                value={appointmentType} 
                onValueChange={(v) => setAppointmentType(v as AppointmentType)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {APPOINTMENT_TYPES.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label>Title</Label>
            <Input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Appointment title"
            />
          </div>

          {/* Time */}
          <div className="space-y-2">
            <Label>Time</Label>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {format(selectedDate, 'dd MMM yyyy')}
              </span>
              <Input 
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-24"
              />
            </div>
          </div>

          {/* Calendar */}
          <div className="border rounded-lg p-2">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md"
            />
          </div>

          {/* Repeat */}
          <div className="flex items-center justify-between">
            <Label>Repeat:</Label>
            <Button variant="ghost" className="text-sm">
              {REPEAT_OPTIONS.find(r => r.value === repeat)?.label}
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4">
            <Button 
              variant="outline" 
              onClick={handleSaveAndClose}
            >
              Save & Close
            </Button>
            <div className="flex items-center gap-2">
              {onCreateInvoice && (
                <Button 
                  variant="outline"
                  onClick={onCreateInvoice}
                  className="text-primary border-primary"
                >
                  Create Invoice
                </Button>
              )}
              <Button onClick={handleCreateAppointment}>
                Create appointment
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
