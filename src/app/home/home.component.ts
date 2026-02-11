import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TopoComponent } from '../components/topo/topo.component';
import { CardComponent } from '../components/card/card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    TopoComponent,
    CardComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
}
