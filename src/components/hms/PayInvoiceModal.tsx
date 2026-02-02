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
import { X } from 'lucide-react';
import { PatientInfo } from './PatientInfo';
import { Invoice, InvoiceItem } from '@/types/hms';
import { formatCurrency } from '@/data/mockData';

interface PayInvoiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice: Invoice | null;
  onPayment: (invoiceId: string, selectedItems: string[], paidVia: string) => void;
  walletBalance?: number;
}

export function PayInvoiceModal({ 
  open, 
  onOpenChange, 
  invoice,
  onPayment,
  walletBalance = 30400
}: PayInvoiceModalProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>(
    invoice?.items.map(item => item.id) || []
  );
  const [payVia, setPayVia] = useState<'wallet' | 'cash' | 'card'>('wallet');

  if (!invoice) return null;

  const toggleItem = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const toggleAll = (checked: boolean) => {
    setSelectedItems(checked ? invoice.items.map(item => item.id) : []);
  };

  const selectedTotal = invoice.items
    .filter(item => selectedItems.includes(item.id))
    .reduce((sum, item) => sum + item.subtotal, 0);

  const selectedDiscount = invoice.items
    .filter(item => selectedItems.includes(item.id))
    .reduce((sum, item) => {
      if (item.discountPercent) {
        return sum + (item.subtotal * item.discountPercent / 100);
      }
      return sum;
    }, 0);

  const totalToPay = selectedTotal - selectedDiscount;

  const handlePayment = () => {
    onPayment(invoice.id, selectedItems, payVia);
    onOpenChange(false);
  };

  const handleClose = () => {
    setSelectedItems([]);
    onOpenChange(false);
  };

  const allSelected = selectedItems.length === invoice.items.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl font-semibold">Pay invoice</DialogTitle>
              <p className="text-sm text-muted-foreground">Invoice No: {invoice.invoiceNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Wallet balance</p>
              <p className="text-xl font-bold text-primary">{formatCurrency(walletBalance)}</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Patient Info */}
          {invoice.patient && (
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <PatientInfo patient={invoice.patient} showNewBadge={false} />
              <div className="text-right text-sm text-muted-foreground">
                <p>25 Sep 2025 | 09:34 AM</p>
              </div>
            </div>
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

          {/* Items Selection */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={allSelected}
                onCheckedChange={(checked) => toggleAll(checked as boolean)}
              />
              <Label>All items</Label>
            </div>
            
            <div className="border rounded-lg divide-y">
              <div className="grid grid-cols-12 gap-2 p-2 bg-muted/50 text-xs font-medium">
                <div className="col-span-1"></div>
                <div className="col-span-7">Item</div>
                <div className="col-span-2 text-center">Qty</div>
                <div className="col-span-2 text-right">Sub total (₦)</div>
              </div>
              {invoice.items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 p-2 items-center text-sm">
                  <div className="col-span-1">
                    <Checkbox
                      checked={selectedItems.includes(item.id)}
                      onCheckedChange={() => toggleItem(item.id)}
                    />
                  </div>
                  <div className="col-span-7">
                    <div>{item.name}</div>
                    {item.category && (
                      <span className="text-xs text-muted-foreground">({item.category})</span>
                    )}
                    {item.discountType === 'global' && (
                      <span className="text-xs text-muted-foreground">(Global: {item.discountPercent}%)</span>
                    )}
                  </div>
                  <div className="col-span-2 text-center">{item.quantity}</div>
                  <div className="col-span-2 text-right font-medium">
                    {formatCurrency(item.subtotal)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Total discount:</span>
              <span className="text-destructive">-{formatCurrency(selectedDiscount)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <span>Total (₦)</span>
              <span>{formatCurrency(totalToPay)}</span>
            </div>
          </div>

          {/* Paid By */}
          <div className="flex items-center justify-between">
            <Label>Paid by:</Label>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium">CD</span>
              </div>
              <span className="text-sm">Clay D.</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end pt-4">
            <Button 
              onClick={handlePayment}
              disabled={selectedItems.length === 0}
            >
              Pay invoice
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
