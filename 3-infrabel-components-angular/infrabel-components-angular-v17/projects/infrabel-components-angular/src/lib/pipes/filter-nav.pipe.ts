import { TranslateService } from '@ngx-translate/core';
import { InfMenuItem } from '../menu-resources/models';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterNav',
  standalone: true,
})
export class FilterNavPipe implements PipeTransform {
  constructor(private translate: TranslateService) {}
  transform(
    value: InfMenuItem[],
    filterBy: string,
    isInputSearch?: boolean,
  ): any[] {
    if (!filterBy) return isInputSearch ? this.hideAll(value) : value;
    filterBy = filterBy ? filterBy.toLowerCase() : null;

    return this.checkSubItems(value, filterBy, isInputSearch);
  }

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
        this.translate
          .instant(newItem.label)
          .toLowerCase()
          .includes(filterBy) ||
        !!newItem.items?.length
      ) {
        filtered.push(newItem);
      }
    });
    return filtered;
  }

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
