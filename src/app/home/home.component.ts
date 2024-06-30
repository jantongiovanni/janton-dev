import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TopoComponent } from '../components/topo/topo.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    TopoComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  currentYear = new Date().getFullYear();
}
