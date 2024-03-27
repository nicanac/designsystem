import { AutoComplete, AutoCompleteModule } from 'primeng/autocomplete';
import { AutocompleteDirective } from './autocomplete.directive';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Button } from 'primeng/button';
import { Dropdown } from 'primeng/dropdown';
import { OverlayModule } from 'primeng/overlay';
import { TieredMenu, TieredMenuSub } from 'primeng/tieredmenu';
import { PositionDirective } from '../position/position.directive';
@Component({
  template: `
    <p-autoComplete
      #ac1
      [infAutocomplete]="ac1"
      [infData]="dataToFilter"
      [(ngModel)]="selectedItem"
      [ngModelOptions]="{ standalone: true }"
    >
    </p-autoComplete>
  `,
  standalone: true,
  imports: [AutoCompleteModule, AutocompleteDirective],

  providers: [provideAnimations()],
})
class TestComponent {
  @ViewChild('ac1') ac: AutoComplete;
  selectedItem: string;
  dataToFilter = [
    'Afghanistan',
    'Albania',
    'Algeria',
    'Andorra',
    'Angola',
    'Antigua and Barbuda',
    'Argentina',
  ];
}
describe('AutocompleteDirective', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, AutocompleteDirective, TestComponent],
      providers: [AutoComplete],
    }).compileComponents();
  });

  it('should create a test component instance', () => {
    const fixture: ComponentFixture<TestComponent> =
      TestBed.createComponent(TestComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });
});
