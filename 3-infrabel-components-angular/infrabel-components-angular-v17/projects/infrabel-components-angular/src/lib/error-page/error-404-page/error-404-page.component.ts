import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';

@Component({
  selector: 'inf-404-page',
  standalone: true,
  imports: [
    RouterModule, ButtonModule, FallbackImageDirective
  ],
  templateUrl: './error-404-page.component.html',
  styleUrl: './error-404-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error404PageComponent {
  @Input() title: string = "Oops, we can’t find your destination";
  @Input() imageTop: string = "assets/images/error-images/404-clouds.svg";
  @Input() imageBottom: string = "assets/images/error-images/404-train.svg";
  @Input() subTitle: string = "Error 404";
  @Input() text: string = "This page can’t be found. But don't panic, we’ll find a better place for you to go.";
  @Input() showButton: boolean = true;
  @Input() buttonText: string = "Go to homepage";
  @Input() buttonLink: string = "/";


  @Input('data') set _data(val: ErrorDataModel) {
    if (val) {
      this.title = val.title;
      this.imageTop = val.imageTop;
      this.imageBottom = val.imageBottom;
      this.subTitle = val.subTitle;
      this.text = val.text;
      this.showButton = val.showButton;
      this.buttonText = val.buttonText;
      this.buttonLink = val.buttonLink;
    }
  }
}

