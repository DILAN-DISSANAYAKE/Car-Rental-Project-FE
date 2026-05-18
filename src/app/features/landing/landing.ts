import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing.html'
})
export class LandingComponent {
  scrollToFeatures() {
    const el = document.getElementById('features-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}