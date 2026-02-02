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
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Camera, Fingerprint, X } from 'lucide-react';
import { CreatePatientForm, Gender } from '@/types/hms';
import { cn } from '@/lib/utils';

interface AddPatientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreatePatientForm) => void;
  generatedPatientId?: string;
}

export function AddPatientModal({ 
  open, 
  onOpenChange, 
  onSubmit,
  generatedPatientId = 'HOSP9876543' 
}: AddPatientModalProps) {
  const [formData, setFormData] = useState<CreatePatientForm>({
    firstName: '',
    middleName: '',
    lastName: '',
    dateOfBirth: undefined,
    gender: '',
    phone: '',
    title: '',
    isNewToHospital: false,
  });

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, avatar: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Reset form
    setFormData({
      firstName: '',
      middleName: '',
      lastName: '',
      dateOfBirth: undefined,
      gender: '',
      phone: '',
      title: '',
      isNewToHospital: false,
    });
    setAvatarPreview(null);
    onOpenChange(false);
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">Add new patient</DialogTitle>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Fill in the patient information in the fields provided below
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar and Fingerprint Section */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="h-16 w-16">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Patient" className="object-cover" />
                  ) : (
                    <AvatarFallback className="bg-muted">
                      <Camera className="h-6 w-6 text-muted-foreground" />
                    </AvatarFallback>
                  )}
                </Avatar>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Button type="button" variant="default" size="sm" className="gap-2">
                  <Camera className="h-4 w-4" />
                  Take patient's picture
                </Button>
                <Button type="button" variant="outline" size="sm" className="gap-2">
                  <Fingerprint className="h-4 w-4" />
                  Add fingerprint
                </Button>
                <p className="text-xs text-muted-foreground">
                  Patient picture should be updated by reception personnel
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <Label className="text-xs text-muted-foreground">Patient ID</Label>
              <p className="font-mono font-medium">{generatedPatientId}</p>
            </div>
          </div>

          {/* Name Fields */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                placeholder="First name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="middleName">Middle name</Label>
              <Input
                id="middleName"
                value={formData.middleName}
                onChange={(e) => setFormData(prev => ({ ...prev, middleName: e.target.value }))}
                placeholder="Middle name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                placeholder="Last name"
                required
              />
            </div>
          </div>

          {/* Title and Hospital Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Select
                value={formData.title}
                onValueChange={(value) => setFormData(prev => ({ ...prev, title: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select title" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mr">Mr</SelectItem>
                  <SelectItem value="mrs">Mrs</SelectItem>
                  <SelectItem value="ms">Ms</SelectItem>
                  <SelectItem value="dr">Dr</SelectItem>
                  <SelectItem value="chief">Chief</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2 pt-8">
              <Checkbox
                id="isNew"
                checked={formData.isNewToHospital}
                onCheckedChange={(checked) => 
                  setFormData(prev => ({ ...prev, isNewToHospital: checked as boolean }))
                }
              />
              <Label htmlFor="isNew" className="text-sm">
                Is patient new to the hospital?
              </Label>
            </div>
          </div>

          {/* DOB, Gender, Phone */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dob">Date of birth</Label>
              <Input
                id="dob"
                type="date"
                onChange={(e) => 
                  setFormData(prev => ({ 
                    ...prev, 
                    dateOfBirth: e.target.value ? new Date(e.target.value) : undefined 
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value as Gender }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+234 XXX XXX XXXX"
                required
              />
            </div>
          </div>

          {/* Existing Patient Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              <span className="font-medium">Tip:</span> If it is an existing Patient ID. Editing the patient's waiting (in line) time is optional.
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit">
              Add Patient
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
