import { TagModule } from 'primeng/tag';
import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { Button } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DatePipe, SlicePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
/**
 * CardComponent is a component that creates and display cards elements by using the
 * PrimeNG's CardModule.
 * Different templating options are implemented including usage of chips, tags, date and buttons.
 */

@Component({
  selector: 'demo-card',
  standalone: true,
  imports: [
    TagModule,
    CardModule,
    Button,
    ChipModule,
    DatePipe,
    RouterModule,
    SlicePipe,
    DemoPageSourceComponent
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  /**
   * Boolean used to display a "New" chip at the top left of the card
   */
  isNew = true;

  /**
   * Current date
   */
  date = new Date();

  /**
   * Simple tags array based on the Tag interface which includes the following properties:
   *  - label: string
   *  - url?: string (optional)
   *  - routerLink?: string (optional)
   *  - icon?: string (optional)
   *  - disabled?: boolean (optional)
   */
  tags: Tag[] = [
    {
      label: 'Technician',
      icon: 'fa fa-tools',
    },
    {
      label: 'Infrabel',
      icon: 'fa fa-train',
    },
  ];

  /**
   * Function triggered when clicking on a button
   */
  public clickBtn() {
    console.log('click');
  }
}

