import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Component, DebugElement } from '@angular/core';
import { HelpComponent } from './help.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';


@Component({
  template: `
    <inf-help>
      <div #customTemplate>Custom Template Content</div>
    </inf-help>
  `,
  imports: [HelpComponent],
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
  it('should render a template when customTemplate is provided in HelpComponent', () => {
    const infHelpElement = byCss('inf-help');
    const customTemplateContent = byCss('div', infHelpElement);

    const expectedTemplateContent = 'Custom Template Content';

    expect(customTemplateContent.nativeElement.innerText).toBe(
      expectedTemplateContent,
    );
  });
});

describe('HelpComponent', () => {
  let fixture: ComponentFixture<HelpComponent>;
  let component: HelpComponent;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, HelpComponent, TranslateModule.forRoot()],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(HelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create HelpComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should render an overlayPanel and button by default', () => {
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const overlayPanelElement = byCss('.p-overlaypanel');
    const buttonElement = byCss('p-button');

    expect(overlayPanelElement).toBeTruthy();
    expect(buttonElement).toBeTruthy();
  });

  it('should render InfLinkComponent when URL is provided', () => {
    component.url = 'http://example.com';

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const infLinkElement = byCss('inf-link');
    const expectedUrl = 'http://example.com';

    expect(infLinkElement).toBeTruthy();
    expect(infLinkElement.componentInstance.url).toBe(expectedUrl);
  });

  it('should not render InfLinkComponent when URL is empty', () => {
    component.url = '';

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const infLinkElement = byCss('inf-link');
    expect(infLinkElement).toBeFalsy();
  });

  it('Should render an accordion in the overlaypanel when faqs are provided', () => {
    component.faqItems = [
      { title: 'Title 1', description: 'Description 1' },
      { title: 'Title 2', description: 'Description 2' },
    ];

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const overlayPanelContentElement = byCss('p-overlayPanel');
    const accordionElement = byCss('p-accordion');

    expect(overlayPanelContentElement).toBeTruthy();
    expect(accordionElement).toBeTruthy();
  });

  it('Should render noFAQ text when faqs are not provided ', () => {
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const overlayPanelContentElement = byCss('.p-overlaypanel-content');
    expect(
      overlayPanelContentElement.nativeElement.innerText.includes(
        'infrabel.noFaq',
      ),
    ).toBe(true);
  });
});
