import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { TRY_LISTS, TryId, TryItem, TryList, isApplePlatform } from '../startdesk-content';

/**
 * The lists of things to try, one on each side of the demo, or both under it
 * where there's no room beside it. They only suggest: the demo is the
 * visitor's to roam, and an item checks itself off when the demo says it has
 * been done. Picking one asks the demo to start it. One at a time is ringed as
 * the one to pick: the first, then, each time something has been done, the next
 * one that hasn't.
 */
@Component({
  selector: 'sd-tries',
  standalone: true,
  templateUrl: './sd-tries.component.html',
  styleUrl: './sd-tries.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SdTriesComponent implements OnChanges {
  /** What the visitor has done so far. */
  @Input({ required: true }) done!: ReadonlySet<TryId>;
  /** An item was picked. */
  @Output() pick = new EventEmitter<TryId>();

  readonly lists = TRY_LISTS;
  readonly total = TRY_LISTS.reduce((sum, { items }) => sum + items.length, 0);

  /** The item to draw the visitor to, until one is picked. */
  cued: TryId | null = this.lists[0].items[0].id;

  private readonly apple = isApplePlatform(navigator.platform);

  ngOnChanges({ done }: SimpleChanges): void {
    const before: ReadonlySet<TryId> = done?.previousValue ?? new Set();
    const order = this.lists.flatMap(({ items }) => items.map(({ id }) => id));
    const last = order.reduce((at, id, i) => (this.done.has(id) && !before.has(id) ? i : at), -1);
    if (last < 0) return;
    // The next one down the lists, then back round to any that were skipped.
    const rest = [...order.slice(last + 1), ...order.slice(0, last)];
    this.cued = rest.find((id) => !this.done.has(id)) ?? null;
  }

  start(id: TryId): void {
    this.cued = null;
    this.pick.emit(id);
  }

  keyOf({ key }: TryItem): string | null {
    return key ? ((this.apple && key.apple) || key.label) : null;
  }

  doneIn({ items }: TryList): number {
    return items.filter(({ id }) => this.done.has(id)).length;
  }
}
