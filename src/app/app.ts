import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import AOS from 'aos';
import { NavbarComponent } from './shared/components/navbar/navbar';
import { FooterComponent } from './shared/components/footer/footer';
import { SidebarComponent } from './shared/components/sidebar/sidebar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, SidebarComponent, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  router = inject(Router);

  ngOnInit() {
    AOS.init({ duration: 800, once: false });
    this.router.events.pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => { setTimeout(() => { AOS.refresh(); }, 100); });
  }

  isPublicRoute(): boolean {
    const url = this.router.url;
    return url === '/' || url === '/login';
  }
}