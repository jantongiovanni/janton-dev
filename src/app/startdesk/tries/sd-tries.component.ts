import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { TRY_LISTS, TryId, TryItem, TryList, isApplePlatform } from '../startdesk-content';

/**
 * The lists of things to try, one on each side of the demo, or both under it
 * where there's no room beside it. They only suggest: the demo is the
 * visitor's to roam, and an item checks itself off when the demo says it has
 * been done. Picking one asks the demo to start it; the first one is ringed
 * until the visitor has found that out, or has done something by themselves.
 */
@Component({
  selector: 'sd-tries',
  standalone: true,
  templateUrl: './sd-tries.component.html',
  styleUrl: './sd-tries.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdTriesComponent {
  /** What the visitor has done so far. */
  @Input({ required: true }) done!: ReadonlySet<TryId>;
  /** An item was picked. */
  @Output() pick = new EventEmitter<TryId>();

  readonly lists = TRY_LISTS;
  readonly total = TRY_LISTS.reduce((sum, { items }) => sum + items.length, 0);

  private picked = false;

  private readonly apple = isApplePlatform(navigator.platform);

  /** Whether to draw the visitor to the first item. */
  get cued(): boolean {
    return !this.picked && this.done.size === 0;
  }

  start(id: TryId): void {
    this.picked = true;
    this.pick.emit(id);
  }

  keyOf({ key }: TryItem): string | null {
    return key ? ((this.apple && key.apple) || key.label) : null;
  }

  doneIn({ items }: TryList): number {
    return items.filter(({ id }) => this.done.has(id)).length;
  }
}
