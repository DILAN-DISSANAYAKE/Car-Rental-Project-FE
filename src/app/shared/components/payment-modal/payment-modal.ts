import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 max-w-md w-full border border-slate-100 dark:border-slate-700">
      <h2 class="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Secure Payment</h2>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Card Number</label>
          <input type="text" placeholder="**** **** **** 1234" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none">
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Expiry</label>
            <input type="text" placeholder="MM/YY" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none">
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">CVV</label>
            <input type="password" placeholder="***" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none">
          </div>
        </div>

        <div class="pt-4">
          <div class="flex justify-between text-lg font-bold mb-4">
            <span>Total Amount</span>
            <span class="text-blue-600">\${{ data.amount }}</span>
          </div>
          
          <div class="flex gap-4">
            <button (click)="dialogRef.close(false)" class="flex-1 py-3 border border-slate-200 dark:border-slate-700 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              Cancel
            </button>
            <button (click)="pay()" [disabled]="isProcessing" class="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all disabled:opacity-50">
              {{ isProcessing ? 'Processing...' : 'Pay Now' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class PaymentModalComponent {
  dialogRef = inject(DialogRef<boolean>);
  data = inject(DIALOG_DATA);
  isProcessing = false;

  pay() {
    this.isProcessing = true;
    setTimeout(() => {
      this.isProcessing = false;
      this.dialogRef.close(true);
    }, 2000);
  }
}
