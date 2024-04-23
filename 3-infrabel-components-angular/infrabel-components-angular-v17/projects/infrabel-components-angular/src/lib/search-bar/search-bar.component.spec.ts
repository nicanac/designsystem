import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SearchBarComponent } from './search-bar.component';
import { Component, DebugElement } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  template: `
    <inf-search-bar>
      <div #customTemplate>Custom Template Content</div>
    </inf-search-bar>
  `,
  imports: [SearchBarComponent],
  standalone: true,
})
class TestHostComponent {}

describe('TestHostComponent with custom template', () => {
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

  it('should create TestHostComponent ', () => {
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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add p-autocomplete by default', () => {
    const autoComplete = byCss('p-autocomplete');
    expect(autoComplete).toBeTruthy();
  });

  it('should render InfLinkComponent when URL is provided', () => {
    component.url = 'http://example.com';

    fixture.detectChanges();

    const infLinkElement = byCss('inf-link');
    const expectedUrl = 'http://example.com';

    expect(infLinkElement).toBeTruthy();
    expect(infLinkElement.componentInstance.url).toBe(expectedUrl);
  });

  it('should not render InfLinkComponent when URL is empty', () => {
    component.url = '';

    fixture.detectChanges();

    const infLinkElement = byCss('inf-link');
    expect(infLinkElement).toBeFalsy();
  });

  it('should throw exception when datafilter is undefined', () => {
    const f = () => component.toggle(undefined);

    expect(() => f()).toThrow(
      'Please add dataToFilter attribute, or choose a different type.',
    );
  });

  it('should emit onSelect on KeyUp Enter', () => {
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
});
