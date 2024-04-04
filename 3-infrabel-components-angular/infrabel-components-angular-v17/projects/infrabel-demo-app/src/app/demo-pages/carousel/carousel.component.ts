import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import { Component, } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { Carousel, CarouselModule } from 'primeng/carousel';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { CarouselNavButtonsDirective } from '../../../../../infrabel-components-angular/src/lib/carousel-nav-buttons-directive/carousel-nav-buttons.directive';

export interface Element {
  header?: string;
  subheader?: string;
  srcImage?: string;
  date?: Date;
  text?: string;
  tags?: Tag[];
  button1Label?: string;
  button2Label?: string;
}

@Component({
  selector: 'demo-carousel',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    DemoPageTitleComponent,
    CarouselModule,
    TagModule,
    ButtonModule,
    CardModule,
    ChipModule,
    DatePipe,
    SlicePipe,
    CarouselNavButtonsDirective],
  providers: [Carousel],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss'
})

export class CarouselComponent {
  responsiveOptions: any[] | undefined = [
    {
      breakpoint: '1199px',
      numVisible: 3,
      numScroll: 1
    },
    {
      breakpoint: '991px',
      numVisible: 3,
      numScroll: 1
    },
    {
      breakpoint: '767px',
      numVisible: 3,
      numScroll: 1
    }
  ];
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
  elements: Element[] = this.getElements();


  constructor() {
  }

  public clickBtn() {
    console.log('click');
  }

  public getElements(): Element[] {
    const elem = {
      header: 'Title section',
      subheader: 'Secondary text',
      srcImage: '../../../assets/images/infrabel-worker.jpg',
      date: new Date(),
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna. sed do eiusmoet dolore magna.',
      tags: this.tags,
      button1Label: 'Action 1',
      button2Label: 'Action 2'
    };

    let elements = []

    for (let index = 0; index < 10; index++) {
      elements.push({
        ...elem,
        header: elem.header + (index + 1),
        subheader: elem.subheader + (index + 1),
      });
    }
    return elements;
  }
}


