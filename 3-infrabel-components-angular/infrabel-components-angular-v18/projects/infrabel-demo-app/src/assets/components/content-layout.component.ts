import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { Button } from 'primeng/button';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
interface Item {
  title: string;
  content: string;
}


@Component({
  selector: 'content-layout',
  standalone: true,
  imports: [DemoPageTitleComponent, Button, DemoPageSourceComponent],
  templateUrl: './content-layout.component.html',
  styleUrl: './content-layout.component.scss',
})
export class ContentLayoutComponent {
  item: Item = {
    title: 'This is a title',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  };

  public clickBtn() {
    console.log('click');
  }
}

