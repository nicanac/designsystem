import { Directive, ElementRef, Host, Input, Optional } from '@angular/core';
import { DomHandler } from 'primeng/dom';
import { TabView, TabPanel } from 'primeng/tabview';
import { AddTabDirective } from './add-tab-directive';

/**
 * Directive providing support for moving in the tabs using the keyboard and scroll
 * through tabs when there is a long list of elements.
 */
@Directive({
  selector: '[infTabView]',
  standalone: true,
})
export class TabViewDirective {
  @Input() scrollable = true;
  constructor(
    private tabView: TabView,
    @Optional() @Host() public addDirective: AddTabDirective,
  ) {
    this.tabView.scrollable = this.scrollable;
    this.tabView.onTabKeyDown = this.onTabKeyDown.bind(this);
    this.tabView.navForward = this.navForward.bind(this);
    this.tabView.updateButtonState = this.updateButtonState.bind(this);
    this.tabView.updateScrollBar = this.updateScrollBar.bind(this);
  }

  updateScrollBar(index: number) {
    const tabHeader = (this.tabView.navbar as ElementRef).nativeElement
      .children[index];

    if (tabHeader) {
      tabHeader.scrollIntoView({ block: 'nearest', inline: 'start' });
    }
  }

  updateButtonState() {
    const content = (this.tabView.content as ElementRef).nativeElement;
    const width = DomHandler.getWidth(content);
    const pos = content.scrollLeft + width;
    this.tabView.backwardIsDisabled = content.scrollLeft === 0;
    this.tabView.forwardIsDisabled =
      Math.round(content.children[0].scrollWidth) <=
      (!this.addDirective
        ? Math.round(pos)
        : Math.round(pos) +
          DomHandler.getWidth(this.addDirective.el.nativeElement) / 2);
  }

  navForward() {
    const content = (this.tabView.content as ElementRef).nativeElement;
    const width = DomHandler.getWidth(content);
    const pos = content.scrollLeft + width;
    const lastPos = content.scrollWidth - width;
    content.scrollLeft = pos >= lastPos ? lastPos : pos;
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
        if (tab.closable) this.tabView.close(event, tab);
        break;
      default:
        break;
    }
  }
}

