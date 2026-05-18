import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { animate, style, transition, trigger } from '@angular/animations';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [@fadeSlide]
      class="flex items-center p-4 mb-4 rounded-lg shadow-lg border-l-4"
      [ngClass]="{
        'bg-green-100 border-green-500 text-green-700': data.type === 'success',
        'bg-red-100 border-red-500 text-red-700': data.type === 'error',
        'bg-blue-100 border-blue-500 text-blue-700': data.type === 'info',
        'bg-yellow-100 border-yellow-500 text-yellow-700': data.type === 'warning'
      }"
    >
      <div class="ml-3 font-medium">{{ data.message }}</div>
      <button 
        (click)="close()" 
        class="ml-auto -mx-1.5 -my-1.5 p-1.5 rounded-lg focus:ring-2 focus:outline-none inline-flex h-8 w-8 transition-colors hover:bg-black/5"
      >
        <span class="sr-only">Close</span>
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
        </svg>
      </button>
    </div>
  `,
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'scale(0.95)' })),
      ]),
    ]),
  ],
})
export class NotificationComponent {
  data: { message: string; type: NotificationType } = { message: '', type: 'info' };
  onClose: () => void = () => {};

  close() {
    this.onClose();
  }
}
