import { Component } from '@angular/core';
import { DemoPageTitleComponent } from "src/app/demo-page-title/demo-page-title.component";
import { DataTagComponent } from "../../../../infrabel-components-angular/src/public-api";
import { DemoPageSourceComponent } from "src/app/demo-page-source-component/demo-page-source.component";

@Component({
  selector: 'data-tag',
  standalone: true,
  imports: [DemoPageTitleComponent, DataTagComponent, DemoPageSourceComponent],
  templateUrl: './data-tag.component.html',
  styleUrl: './data-tag.component.scss'
})
export class DataTagPageComponent {
  text= '<span>Zone </span><span class="bold">Alpha</span>';
  longText='<span>Long description meta<br>data value of zone 1</span>'

}
