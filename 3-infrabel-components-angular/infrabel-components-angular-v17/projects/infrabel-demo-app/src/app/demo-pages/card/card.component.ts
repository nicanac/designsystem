import { TagModule } from 'primeng/tag';
import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DatePipe, CommonModule, SlicePipe } from '@angular/common';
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
    CommonModule,
    DatePipe,
    RouterModule,
    SlicePipe
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  isNew = true;

  date = new Date();
  tags: Tag[] = [
    {
      label: 'Link',
      url: 'https://google.com',
      icon: 'fa fa-check',
    },
    {
      label: 'RouterLink',
      routerLink: '/tag',
    },
    {
      label: 'Button',
    },
  ];

  public clickBtn() {
    console.log('click');
  }

  // TODO: For design purposes, remove after design phase is done
  public getRandomInt(min: number, max: number): number {
    return min + Math.floor(Math.random() * 100);
  }
}

