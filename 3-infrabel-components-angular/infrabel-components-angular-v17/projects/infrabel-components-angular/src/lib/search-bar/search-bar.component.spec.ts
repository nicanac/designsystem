import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SearchBarComponent } from './search-bar.component';
import { Component, DebugElement } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  template: `
    <inf-search-bar type="custom">
      <div #customTemplate>Custom Template Content</div>
    </inf-search-bar>
  `,
  imports: [SearchBarComponent],
  standalone: true,
})
class TestHostComponent {}

describe('TestHostComponent includes SearchBarComponent with custom template', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        TestHostComponent,
        TranslateModule.forRoot(),
      ],
      providers: [TranslateService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.debugElement.children[0].componentInstance;
    fixture.detectChanges();
  });

  it('should create TestHostComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should render a template when customTemplate is provided in SearchBarComponent', () => {
    const infSearchBarElement = byCss('inf-search-bar');
    const customTemplateContent = byCss('div', infSearchBarElement);

    const expectedTemplateContent = 'Custom Template Content';

    expect(customTemplateContent.nativeElement.innerText).toBe(
      expectedTemplateContent,
    );
  });
});

describe('SearchBarComponent', () => {
  let fixture: ComponentFixture<SearchBarComponent>;
  let component: SearchBarComponent;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarComponent, TranslateModule.forRoot()],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create SearchBarComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('SearchBarComponent should display or not InfLinkComponent:', () => {
    it('should render InfLinkComponent when URL & type are provided', () => {
      const expectedUrl = 'https://example.com';
      component.url = expectedUrl;
      component.type = 'link';
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      expect(infLinkElement).toBeTruthy();
      expect(infLinkElement.componentInstance.url).toBe(expectedUrl);
    });

    it('should render InfLinkComponent and not autoComplete when both dataToFilter and URL are provided', () => {
      component.dataToFilter = ['data'];
      component.url = 'https://example.com';
      component.type = 'link';

      fixture.detectChanges();

      const autoCompleteElement = byCss('p-autocomplete');
      const infLinkElement = byCss('inf-link');

      expect(infLinkElement).toBeTruthy();
      expect(autoCompleteElement).toBeFalsy();
    });

    it('should not render InfLinkComponent when URL is empty', () => {
      component.url = '';
      component.type = 'link';

      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      expect(infLinkElement).toBeFalsy();
    });
  });

  describe('SearchBarComponent should display or not autoComplete:', () => {
    it('should render an autocomplete and button by default', () => {
      const autoComplete = byCss('p-autocomplete');
      const buttonElement = byCss('p-button');

      expect(buttonElement).toBeTruthy();
      expect(autoComplete).toBeTruthy();
    });

    it('should render autoComplete when dataToFilter are empty and URL is empty', () => {
      component.dataToFilter = [];
      component.url = '';

      fixture.detectChanges();

      const autoCompleteElement = byCss('p-autocomplete');
      expect(autoCompleteElement).toBeTruthy();
    });
    it('should render autoComplete when dataToFilter are null and URL is empty', () => {
      component.dataToFilter = null;
      component.url = '';

      fixture.detectChanges();

      const autoCompleteElement = byCss('p-autocomplete');
      expect(autoCompleteElement).toBeTruthy();
    });
    it('should render autoComplete when dataToFilter are undefined and URL is empty', () => {
      component.dataToFilter = undefined;
      component.url = '';

      fixture.detectChanges();

      const autoCompleteElement = byCss('p-autocomplete');
      expect(autoCompleteElement).toBeTruthy();
    });

    it('should not render autoComplete when dataToFilter is empty array and URL is not empty', () => {
      component.dataToFilter = [];
      component.type = 'link';
      component.url = 'https://example.com';

      fixture.detectChanges();

      const autoCompleteElement = byCss('p-autocomplete');
      expect(autoCompleteElement).toBeFalsy();
    });

    it('should not render autoComplete when dataToFilter is null and URL is not empty', () => {
      component.dataToFilter = null;
      component.type = 'link';
      component.url = 'https://example.com';

      fixture.detectChanges();

      const autoCompleteElement = byCss('p-autocomplete');
      expect(autoCompleteElement).toBeFalsy();
    });

    it('should not render autoComplete when dataToFilter is undefined and URL is not empty', () => {
      component.dataToFilter = undefined;
      component.url = 'https://example.com';
      component.type = 'link';

      fixture.detectChanges();

      const autoCompleteElement = byCss('p-autocomplete');
      expect(autoCompleteElement).toBeFalsy();
    });

    it('should the autoComplete emit onSelect on KeyUp Enter', () => {
      component.dataToFilter = [];
      const keyUpSpy = jest.spyOn(component, 'keyUp');
      const onSelectEmitterSpy = jest.spyOn(component.onSelect, 'emit');

      const inputElement = fixture.debugElement.query(
        By.css('p-autocomplete input'),
      );

      const evt = new KeyboardEvent('keyup', { key: 'Enter' });
      inputElement.nativeElement.value = 'v';
      inputElement.nativeElement.dispatchEvent(evt);

      expect(keyUpSpy).toHaveBeenCalled();
      expect(onSelectEmitterSpy).toHaveBeenCalled();
    });

    it('should throw exception when datafilter is undefined', () => {
      const f = () => component.toggle(undefined);

      expect(() => f()).toThrow(
        'Please add dataToFilter attribute, or choose a different type.',
      );
    });
  });
});
