import { Component, ElementRef, EventEmitter, Input, Output, computed, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Button, ButtonModule } from 'primeng/button';

@Component({
  selector: 'inf-icon-button',
  standalone: true,
  imports: [ButtonModule,TranslateModule],
  template: `
    <p-button
      (click)="buttonClicked.emit($event)"
      [styleClass]="customStyle"
    >
      <i class="{{ icon }}"></i>
      {{ label | translate }}
    </p-button>
  `,
})
export class IconButtonComponent {
  @Input()
  public icon: string | undefined = undefined;

  @Input()
  public label: string | undefined = undefined;

  @Input()
  public customStyle: string | undefined; 

  @Input() set outlined( val: boolean) {
    this.pButton().outlined = val;
  }

  @Output()
  public buttonClicked = new EventEmitter<any>();

  

  private pButton = viewChild<Button>(Button);

  public nestedButton = computed( () => {
    return this.pButton();
  })

}

