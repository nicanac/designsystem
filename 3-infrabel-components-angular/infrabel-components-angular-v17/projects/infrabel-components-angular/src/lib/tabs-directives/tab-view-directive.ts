import { Directive, Input } from "@angular/core";
import { TabView, TabPanel } from "primeng/tabview";

@Directive({
  selector: '[infTabView]',
  standalone: true
})
export class TabViewDirective {
  @Input() scrollable: boolean = true
  constructor(private tabView: TabView) {
    this.tabView.scrollable = this.scrollable;
    this.tabView.onTabKeyDown = this.onTabKeyDown.bind(this)
  }

  onTabKeyDown(event: KeyboardEvent, tab: TabPanel): void {
    switch (event.code) {
      case 'ArrowLeft':
        this.tabView.onTabArrowLeftKey(event);
        break;

      case 'ArrowRight':
        this.tabView.onTabArrowRightKey(event);
        break;

      case 'Home':
        this.tabView.onTabHomeKey(event);
        break;

      case 'End':
        this.tabView.onTabEndKey(event);
        break;

      case 'PageDown':
        this.tabView.onTabEndKey(event);
        break;

      case 'PageUp':
        this.tabView.onTabHomeKey(event);
        break;

      case 'Enter':
      case 'Space':
        this.tabView.open(event, tab);
        break;

      case 'Delete':
        if (tab.closable)
          this.tabView.close(event, tab);
        break;
      default:
        break;
    }
  }

}