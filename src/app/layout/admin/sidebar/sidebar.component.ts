import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { ADMIN_MENU, MenuItem } from '../admin-menu';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent implements OnInit {
  @Input() isCollapsed = false;
  @Output() collapsedChange = new EventEmitter<boolean>();

  menuItems: MenuItem[] = [];
  currentUser: any = null;
  currentRole: string | null = null;

  constructor(
    private router: Router,
    private auth: AuthService,
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.checkActiveMenu();
      }
    });
  }

  ngOnInit(): void {
    this.currentUser = this.auth.getLoggedInUser();
    this.menuItems = this.filterMenuByRole(ADMIN_MENU, this.currentUser?.role);
    this.checkActiveMenu();
    const saved = localStorage.getItem('sidebar-collapsed');
    if (saved) {
      this.isCollapsed = saved === 'true';
    }
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
    this.collapsedChange.emit(this.isCollapsed);
    localStorage.setItem('sidebar-collapsed', String(this.isCollapsed));
  }

  toggleDropdown(item: MenuItem) {
    item.isOpen = !item.isOpen;
  }

  onDropdownClick(item: MenuItem) {
    if (!this.isCollapsed) {
      this.menuItems.forEach((menu) => {
        if (menu.type === 'dropdown' && menu !== item) {
          menu.isOpen = false;
        }
      });
      this.toggleDropdown(item);
    }
  }

  hasEnabledChildren(item: MenuItem): boolean {
    return item.children?.some((child) => !child.disabled) || false;
  }

  checkActiveMenu() {
    const currentUrl = this.router.url;
    this.menuItems.forEach((item) => {
      if (item.children) {
        const hasActiveChild = item.children.some((child) => currentUrl.includes(child.link || ''));
        item.isOpen = hasActiveChild;
      }
    });
  }

  private isAllowedByRole(item: MenuItem, role: string | null): boolean {
    if (!item.roles || item.roles.length === 0) {
      return true;
    }
    if (!role) {
      return false;
    }
    return item.roles.includes(role);
  }

  private filterMenuByRole(items: MenuItem[], role: string | null): MenuItem[] {
    if (!role) {
      return items;
    }

    const filtered: MenuItem[] = [];
    let pendingHeader: MenuItem | null = null;

    for (const item of items) {
      if (item.type === 'header') {
        pendingHeader = { ...item };
        continue;
      }

      if (item.type === 'dropdown') {
        if (!this.isAllowedByRole(item, role)) {
          continue;
        }
        const children = (item.children || []).filter((child) => this.isAllowedByRole(child, role));
        if (!children.length) {
          continue;
        }
        if (pendingHeader) {
          filtered.push(pendingHeader);
          pendingHeader = null;
        }
        filtered.push({ ...item, children });
        continue;
      }

      if (!this.isAllowedByRole(item, role)) {
        continue;
      }
      if (pendingHeader) {
        filtered.push(pendingHeader);
        pendingHeader = null;
      }
      filtered.push({ ...item });
    }

    return filtered;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
