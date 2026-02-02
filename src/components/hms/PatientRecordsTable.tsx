import { useState } from 'react';
import { PatientRecord } from '@/types/hms';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  MoreHorizontal,
  ArrowUpDown
} from 'lucide-react';
import { PatientInfo } from './PatientInfo';
import { StatusBadge } from './StatusBadge';
import { formatCurrency, formatDate, formatTime } from '@/data/mockData';
import { CLINICS } from '@/types/hms';
import { cn } from '@/lib/utils';

interface PatientRecordsTableProps {
  records: PatientRecord[];
  onAddPatient: () => void;
  onCreateAppointment: () => void;
  onSelectRecord: (record: PatientRecord) => void;
  selectedRecords: string[];
  onToggleSelect: (id: string) => void;
  onSelectAll: (selected: boolean) => void;
}

export function PatientRecordsTable({
  records,
  onAddPatient,
  onCreateAppointment,
  onSelectRecord,
  selectedRecords,
  onToggleSelect,
  onSelectAll,
}: PatientRecordsTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [clinicFilter, setClinicFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredRecords = records.filter((record) => {
    const matchesSearch = 
      `${record.patient.firstName} ${record.patient.lastName} ${record.patient.patientId}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    
    const matchesClinic = clinicFilter === 'all' || record.clinic === clinicFilter;
    
    return matchesSearch && matchesClinic;
  });

  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const allSelected = paginatedRecords.length > 0 && 
    paginatedRecords.every(r => selectedRecords.includes(r.id));

  return (
    <div className="flex flex-col h-full bg-background rounded-lg border shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground text-xs font-bold">P</span>
            </div>
            <span className="font-semibold">Plural</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {formatDate(new Date())}
          </span>
          <span className="text-sm text-muted-foreground">
            {formatTime(new Date())}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Hi Mr Daniel</span>
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium">D</span>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <Button onClick={onAddPatient} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add new patient
          </Button>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find patient"
              className="pl-9 w-64"
            />
          </div>
        </div>
        
        <Button onClick={onCreateAppointment} className="bg-primary">
          <Plus className="h-4 w-4 mr-1" />
          Create appointment
        </Button>
      </div>

      {/* Tabs and Filters */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-primary font-medium">
            Appointments
          </Button>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={clinicFilter} onValueChange={setClinicFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="All clinics" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All clinics</SelectItem>
              {CLINICS.map(clinic => (
                <SelectItem key={clinic} value={clinic}>{clinic}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <ArrowUpDown className="h-4 w-4 mr-1" />
            Sort by
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox 
                  checked={allSelected}
                  onCheckedChange={(checked) => onSelectAll(checked as boolean)}
                />
              </TableHead>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Patient Information</TableHead>
              <TableHead>Clinic</TableHead>
              <TableHead>Wallet bal. (₦)</TableHead>
              <TableHead>Time; Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedRecords.map((record, index) => (
              <TableRow 
                key={record.id}
                className={cn(
                  'cursor-pointer hover:bg-muted/50',
                  record.isHighlighted && 'bg-primary/5 border-l-2 border-l-primary'
                )}
                onClick={() => onSelectRecord(record)}
              >
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox 
                    checked={selectedRecords.includes(record.id)}
                    onCheckedChange={() => onToggleSelect(record.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <PatientInfo patient={record.patient} showNewBadge={true} />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {record.patient.isNewPatient && (
                      <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                        New
                      </Badge>
                    )}
                    <span>{record.clinic}</span>
                  </div>
                </TableCell>
                <TableCell>{formatCurrency(record.walletBalance)}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-primary font-medium">
                      {formatTime(record.appointmentTime)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(record.appointmentTime)}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={record.status} />
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t">
        <span className="text-sm text-muted-foreground">
          1 - {Math.min(currentPage * itemsPerPage, filteredRecords.length)} of {filteredRecords.length}
        </span>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="icon"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
