import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TopoGlDirective } from '../../startdesk/topo-gl.directive';
import { ABOUT, SOCIALS } from '../home-content';

/** A bit about Joe, then a way to say hi over the StartDesk page's glow topo. */
@Component({
  selector: 'jd-about',
  standalone: true,
  imports: [TopoGlDirective],
  templateUrl: './jd-about.component.html',
  styleUrl: './jd-about.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JdAboutComponent {
  readonly about = ABOUT;
  readonly socials = SOCIALS;
}
