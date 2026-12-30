import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TopoGlDirective } from '../../startdesk/topo-gl.directive';
import { PROJECTS } from '../home-content';

/** The rest of Joe's projects, under the featured StartDesk window. */
@Component({
  selector: 'jd-projects',
  standalone: true,
  imports: [TopoGlDirective],
  templateUrl: './jd-projects.component.html',
  styleUrl: './jd-projects.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JdProjectsComponent {
  readonly projects = PROJECTS;
}
