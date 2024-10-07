import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TopoComponent } from '../components/topo/topo.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
}
