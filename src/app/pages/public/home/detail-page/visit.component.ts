import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-visit',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './visit.component.html',
})
export class VisitComponent {}
