import { Component, Input } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { TagModule } from "primeng/tag";
import { DataTagComponent } from '../../../../../infrabel-components-angular/src/lib/data-tag/data-tag.component';
import { DemoPageSourceComponent } from "src/app/demo-page-source-component/demo-page-source.component";

@Component({
  selector: 'data-tag',
  standalone: true,
    imports: [
    DemoPageTitleComponent,
    TagModule,
    DataTagComponent,
    DemoPageSourceComponent
],
  templateUrl: './data-tag.component.html',
  styleUrl: './data-tag.component.scss'
})
export class DataTagPageComponent {
  text= '<span>Zone </span><span class="bold">Alpha</span>';
  longText='<span>Long description meta<br>data value of zone 1</span>'

}
