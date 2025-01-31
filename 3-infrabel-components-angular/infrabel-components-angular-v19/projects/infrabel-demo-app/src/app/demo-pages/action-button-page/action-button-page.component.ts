import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { InfBadgeDirective } from '../../../../../infrabel-components-angular/src/lib/badge/badge.directive';

@Component({
  selector: 'action-button-page',
  standalone: true,
  imports: [Button, InfBadgeDirective],
  templateUrl: './action-button-page.component.html',
  styleUrl: './action-button-page.component.scss',
})
export class ActionButtonPageComponent {}

