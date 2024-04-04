import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { AutoComplete, AutoCompleteModule } from 'primeng/autocomplete';
import { AutocompleteDirective } from './autocomplete.directive';

@Component({
  template: `
    <p-autoComplete
      #ac
      [suggestions]="dataToFilter"
      [(ngModel)]="selectedItem"
      [ngModelOptions]="{ standalone: true }"
    >
    </p-autoComplete>
  `,
  standalone: true,
  imports: [AutoCompleteModule, FormsModule, AutocompleteDirective],

  providers: [provideAnimations()],
})
class NoDirectiveComponent {
  @ViewChild('ac') ac: AutoComplete;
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
@Component({
  template: `
    <p-autoComplete
      #ac
      [infAutocomplete]="dataToFilter"
      [(ngModel)]="selectedItem"
      [ngModelOptions]="{ standalone: true }"
    >
    </p-autoComplete>
  `,
  standalone: true,
  imports: [AutoCompleteModule, FormsModule, AutocompleteDirective],

  providers: [provideAnimations()],
})
class DirectiveComponent {
  @ViewChild('ac') ac: AutoComplete;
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
      imports: [NoopAnimationsModule, AutocompleteDirective],
      providers: [AutoComplete],
    }).compileComponents();
  });

  it('should create a test component instance without itemTemplate', () => {
    const fixture: ComponentFixture<NoDirectiveComponent> =
      TestBed.createComponent(NoDirectiveComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
    expect(component.ac.itemTemplate).toBeFalsy();
  });

  it('should add itemTemplate to Autocomplete', async () => {
    const fixture: ComponentFixture<DirectiveComponent> =
      TestBed.createComponent(DirectiveComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component.ac.itemTemplate).toBeTruthy();
  });
});
