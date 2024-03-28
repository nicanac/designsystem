import { Component } from '@angular/core';
import {AutoCompleteModule} from "primeng/autocomplete";
import {ButtonModule} from "primeng/button";
import {DemoPageTitleComponent} from "../../demo-page-title/demo-page-title.component";
import {AvatarModule} from "primeng/avatar";

@Component({
  selector: 'avatar',
  standalone: true,
  imports: [
    ButtonModule,
    DemoPageTitleComponent,
    AvatarModule
  ],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss'
})
export class AvatarComponent {

}
