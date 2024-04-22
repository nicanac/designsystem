import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { DebugElement } from '@angular/core';
import { HelpComponent } from './help.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';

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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render an overlayPanel and button by default', () => {
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const overlayPanelElement = byCss('.p-overlaypanel');
    expect(overlayPanelElement).toBeTruthy();
    const buttonElement = byCss('.p-button');
    expect(buttonElement).toBeTruthy();
  });

  it('should render InfLinkComponent when URL is provided', () => {
    component.url = 'http://example.com';
    component.btnLabel = 'Link Label';
    component.icon = 'fa-icon';

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const infLinkElement = byCss('inf-link');
    expect(infLinkElement).toBeTruthy();
    expect(infLinkElement.componentInstance.linkLabel).toBe('Link Label');
    expect(infLinkElement.componentInstance.icon).toBe('fa-icon');
    expect(infLinkElement.componentInstance.url).toBe('http://example.com');
  });

  it('should not render InfLinkComponent when URL is not provided and provided an overlayPanel', () => {
    component.url = '';
    component.btnLabel = 'Link Label';
    component.icon = 'fa-icon';

    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const infLinkElement = byCss('inf-link');

    expect(infLinkElement).toBeFalsy();

    const overlayPanelElement = byCss('.p-overlaypanel');
    expect(overlayPanelElement).toBeTruthy();
  });

  it('Should render an accordion with 3 accordionTabs when 3 faqs are provided', () => {
    component.faqItems = [
      { title: 'Title 1', description: 'Description 1' },
      { title: 'Title 2', description: 'Description 2' },
      { title: 'Title 3', description: 'Description 3' },
    ];
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const overlayPanelContentElement = byCss('.p-overlaypanel-content');
    expect(overlayPanelContentElement).toBeTruthy();

    const accordionTabElement =
      overlayPanelContentElement.nativeElement.querySelectorAll(
        '.p-accordion-tab',
      );
    expect(accordionTabElement).toBeTruthy();
    expect(accordionTabElement.length).toBe(component.faqItems.length);
  });

  it('Should render noFAQ text when no faq are provided ', () => {
    component.faqItems = [];
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const overlayPanelContentElement = byCss('.p-overlaypanel-content');
    expect(
      overlayPanelContentElement.nativeElement.innerText.includes(
        'infrabel.noFaq',
      ),
    ).toBe(true);
  });

  it('Should not rendered noFAQ text when faq are provided ', () => {
    component.faqItems = [
      { title: 'Title 1', description: 'Description 1' },
      { title: 'Title 2', description: 'Description 2' },
    ];
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = byCss('.p-overlaypanel-content');
    expect(divElement.nativeElement.innerText.includes('infrabel.noFaq')).toBe(
      false,
    );
  });
});
