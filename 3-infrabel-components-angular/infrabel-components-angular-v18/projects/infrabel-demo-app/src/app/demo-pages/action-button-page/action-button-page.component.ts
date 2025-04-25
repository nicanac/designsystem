import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { InfBadgeDirective } from '../../../../../infrabel-components-angular/src/lib/badge/badge.directive';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'action-button-page',
  standalone: true,
  imports: [Button, InfBadgeDirective,DemoPageSourceComponent],
  templateUrl: './action-button-page.component.html',
  styleUrl: './action-button-page.component.scss',
})
export class ActionButtonPageComponent {}

