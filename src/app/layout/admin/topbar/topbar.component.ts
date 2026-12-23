import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../../services/auth.service'; // Adjust path if needed
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topbar.component.html', // ✅ Links to external HTML
  styleUrls: ['./topbar.component.css'], // ✅ Links to external CSS
})
export class TopbarComponent implements OnInit {
  env = environment;
  @Output() toggleSidebar = new EventEmitter<void>();

  currentUser: any = null;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    // Get real user data from your AuthService
    this.currentUser = this.auth.getLoggedInUser();
  }

  onLogout() {
    this.auth.logout();
  }
}
