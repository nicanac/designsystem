import { TagModule } from 'primeng/tag';
import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DatePipe, SlicePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';

@Component({
  selector: 'demo-card',
  standalone: true,
  imports: [
    TagModule,
    CardModule,
    ButtonModule,
    ChipModule,
    DatePipe,
    RouterModule,
    SlicePipe,
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  isNew = true;
  date = new Date();
  tags: Tag[] = [
    {
      label: 'Technician',
      icon: 'fa fa-check',
    },
    {
      label: 'Infrabel',
      icon: 'fa fa-train',
    },
  ];

  public clickBtn() {
    console.log('click');
  }
}

