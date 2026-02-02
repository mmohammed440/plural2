import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X, Trash2 } from 'lucide-react';
import { PatientInfo } from './PatientInfo';
import { 
  Invoice, 
  InvoiceItem, 
  Patient,
  CreateInvoiceForm 
} from '@/types/hms';
import { formatCurrency, mockPatients } from '@/data/mockData';
import { PatientSearch } from './PatientSearch';

interface CreateInvoiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateInvoiceForm) => void;
  onContinueToPay?: (invoice: Invoice) => void;
  preselectedPatient?: Patient | null;
  walletBalance?: number;
}

const defaultItems: InvoiceItem[] = [
  { id: '1', name: 'HMS fee', quantity: 1, unitPrice: 250, subtotal: 250 },
  { 
    id: '2', 
    name: 'Consultation: Neurology', 
    category: 'Category: 5%',
    discountType: 'category',
    discountPercent: 5,
    quantity: 2, 
    unitPrice: 500, 
    subtotal: 1000 
  },
  { 
    id: '3', 
    name: 'Procedures: Marsupialization', 
    discountType: 'global',
    discountPercent: 10,
    quantity: 2, 
    unitPrice: 500, 
    subtotal: 1000 
  },
  { 
    id: '4', 
    name: 'Others: Oxygen via nasal canula', 
    discountType: 'global',
    discountPercent: 10,
    quantity: 2, 
    unitPrice: 5000, 
    subtotal: 10000 
  },
];

export function CreateInvoiceModal({ 
  open, 
  onOpenChange, 
  onSubmit,
  onContinueToPay,
  preselectedPatient,
  walletBalance = 30400
}: CreateInvoiceModalProps) {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(preselectedPatient || null);
  const [items, setItems] = useState<InvoiceItem[]>(defaultItems);
  const [serviceOnCredit, setServiceOnCredit] = useState(false);
  const [issuedBy, setIssuedBy] = useState('Clay D.');
  const [payVia, setPayVia] = useState<'wallet' | 'cash' | 'card'>('wallet');

  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const totalDiscount = items.reduce((sum, item) => {
    if (item.discountPercent) {
      return sum + (item.subtotal * item.discountPercent / 100);
    }
    return sum;
  }, 0);
  const total = subtotal - totalDiscount;

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleQuantityChange = (id: string, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return {
          ...item,
          quantity: newQuantity,
          subtotal: item.unitPrice * newQuantity,
        };
      }
      return item;
    }));
  };

  const handleSubmit = () => {
    if (!selectedPatient) return;
    
    const formData: CreateInvoiceForm = {
      patientId: selectedPatient.id,
      items: items.map(({ id, ...rest }) => rest),
      serviceOnCredit,
      issuedBy,
    };
    
    onSubmit(formData);
    handleClose();
  };

  const handleContinueToPay = () => {
    if (!selectedPatient) return;
    
    const invoice: Invoice = {
      id: Date.now().toString(),
      invoiceNumber: Math.floor(Math.random() * 10000000).toString(),
      patientId: selectedPatient.id,
      patient: selectedPatient,
      items,
      subtotal,
      totalDiscount,
      total,
      issuedBy,
      issuedAt: new Date(),
      serviceOnCredit,
      status: 'pending',
    };
    
    onContinueToPay?.(invoice);
  };

  const handleClose = () => {
    setSelectedPatient(null);
    setItems(defaultItems);
    setServiceOnCredit(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl font-semibold">Create invoice</DialogTitle>
              <p className="text-sm text-muted-foreground">Invoice No: 2509203</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Wallet balance</p>
              <p className="text-xl font-bold text-primary">{formatCurrency(walletBalance)}</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Patient Info */}
          {selectedPatient ? (
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <PatientInfo patient={selectedPatient} showNewBadge={false} />
              <div className="text-right text-sm text-muted-foreground">
                <p>25 Sep 2025 | 09:34 AM</p>
              </div>
            </div>
          ) : (
            <PatientSearch
              patients={mockPatients}
              onSelect={setSelectedPatient}
              selectedPatient={selectedPatient}
            />
          )}

          {/* Appointment Info */}
          <div className="text-sm text-muted-foreground">
            New appointment | Walk-in → Neurology | 09:34AM, Today
          </div>

          {/* Pay Via */}
          <div className="flex items-center gap-4">
            <Label>Pay via wallet</Label>
            <Select value={payVia} onValueChange={(v) => setPayVia(v as 'wallet' | 'cash' | 'card')}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="wallet">Wallet</SelectItem>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="card">Card</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amount Field (for wallet) */}
          {payVia === 'wallet' && (
            <div className="flex items-center gap-2">
              <Label>Amount (₦)</Label>
              <span className="text-lg font-semibold">{formatCurrency(total)}</span>
            </div>
          )}

          {/* Items */}
          <div className="space-y-2">
            <Label>Items</Label>
            <div className="border rounded-lg divide-y">
              <div className="grid grid-cols-12 gap-2 p-2 bg-muted/50 text-xs font-medium">
                <div className="col-span-6">Item</div>
                <div className="col-span-2 text-center">Qty</div>
                <div className="col-span-3 text-right">Sub total (₦)</div>
                <div className="col-span-1"></div>
              </div>
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 p-2 items-center text-sm">
                  <div className="col-span-6">
                    <div>{item.name}</div>
                    {item.category && (
                      <span className="text-xs text-muted-foreground">({item.category})</span>
                    )}
                    {item.discountType === 'global' && (
                      <span className="text-xs text-muted-foreground">(Global: {item.discountPercent}%)</span>
                    )}
                  </div>
                  <div className="col-span-2 flex items-center justify-center gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6"
                      onClick={() => handleQuantityChange(item.id, -1)}
                    >
                      -
                    </Button>
                    <span>{item.quantity}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6"
                      onClick={() => handleQuantityChange(item.id, 1)}
                    >
                      +
                    </Button>
                  </div>
                  <div className="col-span-3 text-right font-medium">
                    {formatCurrency(item.subtotal)}
                  </div>
                  <div className="col-span-1 text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6 text-destructive"
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Total discount:</span>
              <span className="text-destructive">-{formatCurrency(totalDiscount)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <span>Total (₦)</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          {/* Service on Credit */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Label>Service on credit</Label>
            </div>
            <Checkbox
              checked={serviceOnCredit}
              onCheckedChange={(checked) => setServiceOnCredit(checked as boolean)}
            />
          </div>

          {/* Issued By */}
          <div className="flex items-center justify-between">
            <Label>Issued by:</Label>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium">CD</span>
              </div>
              <span className="text-sm">{issuedBy}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4">
            <Button variant="outline" onClick={handleSubmit}>
              Create Invoice
            </Button>
            <Button onClick={handleContinueToPay}>
              Continue to pay
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
