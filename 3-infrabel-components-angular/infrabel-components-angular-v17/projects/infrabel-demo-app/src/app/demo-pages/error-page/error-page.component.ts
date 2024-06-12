import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { Button } from 'primeng/button';
import { NavigationExtras, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import {
  Error401PageComponent,
  Error404PageComponent,
  Error500PageComponent,
  Error504PageComponent,
  DefaultErrorPageComponent,
  InfErrorPageComponent,
  ErrorDataModel,
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'error-page',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    Error401PageComponent,
    Error404PageComponent,
    Error500PageComponent,
    Error504PageComponent,
    DefaultErrorPageComponent,
    InfErrorPageComponent,
    Button,
  ],
  templateUrl: './error-page.component.html',
  styleUrl: './error-page.component.scss',
})
export class ErrorPageComponent {
  constructor(private router: Router) {
    const error = new HttpErrorResponse({ status: 0 });
    const errorData: ErrorDataModel = {
      buttonLink: '/',
      buttonText: 'Home Page',
      showButton: true,
      subTitle: 'Error Page',
      title: 'Welcome to error page',
      image: 'assets/images/error-images/401.svg',
      text: "Let's search for it together :P",
    };
    const navigationExtras: NavigationExtras = { state: { error, errorData } };
    this.router.navigateByUrl('error-page', navigationExtras);
  }
  changeError(status: number) {
    const error = new HttpErrorResponse({ status });
    const navigationExtras: NavigationExtras = { state: { error: error } };
    this.router.navigateByUrl('error-page', navigationExtras);
  }
}

