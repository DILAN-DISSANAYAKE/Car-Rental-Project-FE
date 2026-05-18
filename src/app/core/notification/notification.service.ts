import { Injectable, Injector, inject } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { NotificationComponent, NotificationType } from './notification.component';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private overlay = inject(Overlay);
  private injector = inject(Injector);

  show(message: string, type: NotificationType = 'info', duration: number = 3000) {
    const overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .global()
        .top('20px')
        .right('20px'),
      hasBackdrop: false,
    });

    const portal = new ComponentPortal(NotificationComponent);
    const componentRef = overlayRef.attach(portal) as any;
    
    componentRef.instance.data = { message, type };
    componentRef.instance.onClose = () => {
      overlayRef.dispose();
    };

    setTimeout(() => {
      overlayRef.dispose();
    }, duration);
  }

  success(message: string) {
    this.show(message, 'success');
  }

  error(message: string) {
    this.show(message, 'error');
  }

  warning(message: string) {
    this.show(message, 'warning');
  }

  info(message: string) {
    this.show(message, 'info');
  }
}
