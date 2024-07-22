import { InfMenuItem } from '../menu-resources/models';
import { Pipe, PipeTransform } from '@angular/core';
import { translate } from '@jsverse/transloco';

/**
 * Custom pipe for filtering navigation items, used on navigation blocks such as inf-nav
 */
@Pipe({
  name: 'filterNav',
  standalone: true,
})
export class FilterNavPipe implements PipeTransform {
  constructor() {}

  /**
   * Transforms the input array of navigation items based on the provided filter.
   * @param value - The array of navigation items to be filtered.
   * @param filterBy - The filter string to be applied.
   * @param isInputSearch - Optional flag indicating if there is an input search; in this case, we expand all sub-items.
   * @returns The filtered array of navigation items.
   */
  transform(
    value: InfMenuItem[],
    filterBy: string,
    isInputSearch?: boolean,
  ): any[] {
    if (!filterBy) return isInputSearch ? this.hideAll(value) : value;
    filterBy = filterBy ? filterBy.toLowerCase() : null;

    return this.checkSubItems(value, filterBy, isInputSearch);
  }

  /**
   * Recursively checks and filters the sub-items of a navigation item.
   * @param items - The array of navigation items to be checked and filtered.
   * @param filterBy - The filter string to be applied.
   * @param isInputSearch - Flag indicating if there is an input search; in this case, we expand all sub-items.
   * @returns The filtered array of navigation items.
   */
  private checkSubItems(
    items: InfMenuItem[],
    filterBy: string,
    isInputSearch: boolean,
  ) {
    const filtered: InfMenuItem[] = [];
    items.forEach((itemModel) => {
      const newItem: InfMenuItem = { ...itemModel };
      if (newItem.items) {
        newItem.items = this.checkSubItems(
          newItem.items,
          filterBy,
          isInputSearch,
        );
      }
      if (isInputSearch) {
        newItem.expanded = !!newItem.items?.length;
      }
      if (
        translate(newItem.label).toLowerCase().includes(filterBy) ||
        !!newItem.items?.length
      ) {
        filtered.push(newItem);
      }
    });
    return filtered;
  }

  /**
   * Recursively hides all sub-items of a navigation item.
   * @param items - The array of navigation items to be hidden.
   * @returns The array of navigation items with all sub-items hidden.
   */
  private hideAll(items: InfMenuItem[]) {
    items.forEach((itemModel) => {
      if (itemModel.items) {
        this.hideAll(itemModel.items);
      }
      itemModel.expanded = false;
    });
    return items;
  }
}
