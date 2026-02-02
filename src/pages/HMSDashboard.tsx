import { useState, useCallback } from 'react';
import {
    PatientRecordsTable,
    AddPatientModal,
    CreateAppointmentModal,
    CreateInvoiceModal,
    PayInvoiceModal,
} from '@/components/hms';
import {
    PatientRecord,
    Patient,
    Invoice,
    CreatePatientForm,
    CreateAppointmentForm,
    CreateInvoiceForm
} from '@/types/hms';
import { mockPatientRecords, mockPatients } from '@/data/mockData';
import { toast } from '@/hooks/use-toast';

export default function HMSDashboard() {
    // State for records
    const [records, setRecords] = useState<PatientRecord[]>(mockPatientRecords);
    const [patients, setPatients] = useState<Patient[]>(mockPatients);
    const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
    const [selectedRecord, setSelectedRecord] = useState<PatientRecord | null>(null);

    // Modal states
    const [addPatientOpen, setAddPatientOpen] = useState(false);
    const [createAppointmentOpen, setCreateAppointmentOpen] = useState(false);
    const [createInvoiceOpen, setCreateInvoiceOpen] = useState(false);
    const [payInvoiceOpen, setPayInvoiceOpen] = useState(false);

    // Current invoice for payment
    const [currentInvoice, setCurrentInvoice] = useState<Invoice | null>(null);

    // Handlers
    const handleAddPatient = useCallback(() => {
        setAddPatientOpen(true);
    }, []);

    const handleCreateAppointment = useCallback(() => {
        setCreateAppointmentOpen(true);
    }, []);

    const handleSelectRecord = useCallback((record: PatientRecord) => {
        setSelectedRecord(record);
        // Could open a detail view or do other actions
    }, []);

    const handleToggleSelect = useCallback((id: string) => {
        setSelectedRecords(prev =>
            prev.includes(id)
                ? prev.filter(r => r !== id)
                : [...prev, id]
        );
    }, []);

    const handleSelectAll = useCallback((selected: boolean) => {
        setSelectedRecords(selected ? records.map(r => r.id) : []);
    }, [records]);

    // Form submissions
    const handlePatientSubmit = useCallback((data: CreatePatientForm) => {
        const newPatient: Patient = {
            id: Date.now().toString(),
            patientId: `HOSP${Math.floor(Math.random() * 1000000)}`,
            firstName: data.firstName,
            middleName: data.middleName,
            lastName: data.lastName,
            dateOfBirth: data.dateOfBirth || new Date(),
            gender: data.gender || 'male',
            phone: data.phone,
            isNewPatient: data.isNewToHospital,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        setPatients(prev => [...prev, newPatient]);

        toast({
            title: 'Patient Added',
            description: `${newPatient.firstName} ${newPatient.lastName} has been added successfully.`,
        });
    }, []);

    const handleAppointmentSubmit = useCallback((data: CreateAppointmentForm) => {
        // Find the patient
        const patient = patients.find(p => p.id === data.patientId);
        if (!patient) return;

        const newRecord: PatientRecord = {
            id: Date.now().toString(),
            patient,
            clinic: data.clinic,
            walletBalance: 0,
            appointmentTime: data.scheduledTime,
            status: 'processing',
            isHighlighted: true,
        };

        setRecords(prev => [newRecord, ...prev]);

        toast({
            title: 'Appointment Created',
            description: `Appointment for ${patient.firstName} ${patient.lastName} has been scheduled.`,
        });
    }, [patients]);

    const handleInvoiceSubmit = useCallback((data: CreateInvoiceForm) => {
        toast({
            title: 'Invoice Created',
            description: 'Invoice has been created successfully.',
        });
    }, []);

    const handleContinueToPay = useCallback((invoice: Invoice) => {
        setCurrentInvoice(invoice);
        setCreateInvoiceOpen(false);
        setPayInvoiceOpen(true);
    }, []);

    const handlePayment = useCallback((invoiceId: string, selectedItems: string[], paidVia: string) => {
        toast({
            title: 'Payment Successful',
            description: `Invoice ${invoiceId} has been paid via ${paidVia}.`,
        });
        setCurrentInvoice(null);
    }, []);

    const handleOpenCreateInvoice = useCallback(() => {
        setCreateAppointmentOpen(false);
        setCreateInvoiceOpen(true);
    }, []);

    return (
        <div className="h-screen bg-muted/30 p-4">
            <PatientRecordsTable
                records={records}
                onAddPatient={handleAddPatient}
                onCreateAppointment={handleCreateAppointment}
                onSelectRecord={handleSelectRecord}
                selectedRecords={selectedRecords}
                onToggleSelect={handleToggleSelect}
                onSelectAll={handleSelectAll}
            />

            <AddPatientModal
                open={addPatientOpen}
                onOpenChange={setAddPatientOpen}
                onSubmit={handlePatientSubmit}
            />

            <CreateAppointmentModal
                open={createAppointmentOpen}
                onOpenChange={setCreateAppointmentOpen}
                onSubmit={handleAppointmentSubmit}
                onCreateInvoice={handleOpenCreateInvoice}
            />

            <CreateInvoiceModal
                open={createInvoiceOpen}
                onOpenChange={setCreateInvoiceOpen}
                onSubmit={handleInvoiceSubmit}
                onContinueToPay={handleContinueToPay}
            />

            <PayInvoiceModal
                open={payInvoiceOpen}
                onOpenChange={setPayInvoiceOpen}
                invoice={currentInvoice}
                onPayment={handlePayment}
            />
        </div>
    );
}
