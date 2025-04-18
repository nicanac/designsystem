import { Component } from '@angular/core';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'scrollbar-page',
  standalone: true,
  imports: [ShowSourceComponent],
  templateUrl: './scrollbar-page.component.html',
  styleUrl: './scrollbar-page.component.scss'
})
export class ScrollbarPageComponent {

}
