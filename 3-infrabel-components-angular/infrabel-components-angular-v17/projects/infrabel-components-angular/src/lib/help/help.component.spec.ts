import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Component, DebugElement, ViewChild } from '@angular/core';
import { HelpComponent } from './help.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';
import { DialogModule } from 'primeng/dialog';

@Component({
  template: `
    <inf-help type="custom">
      <div #customTemplate>
        <p-dialog
          #overlay
          [modal]="true"
          [visible]="true"
          >Custom Template Content</p-dialog
        >
      </div>
    </inf-help>
  `,
  imports: [HelpComponent, DialogModule],
  standalone: true,
})
class TestHostComponent {
  @ViewChild('help') help: HelpComponent;
}

describe('TestHostComponent includes HelpComponent with custom template', () => {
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
        DialogModule,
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
    const expectedTemplateContent = 'Custom Template Content';
    expect(byCss('.p-dialog')).toBeTruthy();
    expect(byCss('.p-dialog-content').nativeElement.innerText).toBe(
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

  describe('HelpComponent should display or not InfLinkComponent:', () => {
    it('should render InfLinkComponent when URL is provided', () => {
      component.url = 'http://example.com';
      component.type = 'link';
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      const expectedUrl = 'http://example.com';

      expect(infLinkElement).toBeTruthy();
      expect(infLinkElement.componentInstance.url).toBe(expectedUrl);
    });

    it('should render InfLinkComponent and not overlayPanel when both faqItems and URL are provided', () => {
      component.faqItems = [{ title: 'Question 1', description: 'Answer 1' }];
      component.url = 'http://example.com';
      component.type = 'link';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      const infLinkElement = byCss('inf-link');

      expect(infLinkElement).toBeTruthy();
      expect(overlayPanelElement).toBeFalsy();
    });

    it('should not render InfLinkComponent when URL is empty', () => {
      component.url = '';
      component.type = 'link';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      expect(infLinkElement).toBeFalsy();
    });
  });

  describe('HelpComponent should display or not OverlayPanel:', () => {
    it('should render an overlayPanel and button by default', () => {
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlaypanel');
      const buttonElement = byCss('p-button');

      expect(overlayPanelElement).toBeTruthy();
      expect(buttonElement).toBeTruthy();
    });
    it('should render overlayPanel when faqItems are empty and URL is empty', () => {
      component.faqItems = [];
      component.url = '';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeTruthy();
    });
    it('should render overlayPanel when faqItems are null and URL is empty', () => {
      component.faqItems = null;
      component.url = '';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeTruthy();
    });
    it('should render overlayPanel when faqItems are undefined and URL is empty', () => {
      component.faqItems = undefined;
      component.url = '';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeTruthy();
    });

    it('should not render overlayPanel when faqItems is empty array and URL is not empty', () => {
      component.faqItems = [];
      component.url = 'http://example.com';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeFalsy();
    });

    it('should not render overlayPanel when faqItems is null and URL is not empty', () => {
      component.faqItems = null;
      component.url = 'http://example.com';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeFalsy();
    });

    it('should not render overlayPanel when faqItems is undefined and URL is not empty', () => {
      component.faqItems = undefined;
      component.url = 'http://example.com';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeFalsy();
    });
  });
  describe('HelpComponent should display or not accordion or noFAQ text in OverlayPanel:', () => {
    it('should render accordion when faqItems are provided', () => {
      component.faqItems = [
        { title: 'Title 1', description: 'Description 1' },
        { title: 'Title 2', description: 'Description 2' },
      ];
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelContentElement = byCss('.p-overlaypanel-content');
      const accordionTabElement =
        overlayPanelContentElement.nativeElement.querySelectorAll(
          '.p-accordion-tab',
        );

      expect(accordionTabElement).toBeTruthy();
      expect(accordionTabElement.length).toBe(component.faqItems.length);
    });
    it('should render noFAQ text when faqItems and URL are not provided ', () => {
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelContentElement = byCss('.p-overlaypanel-content');
      expect(
        overlayPanelContentElement.nativeElement.innerText.includes(
          'infrabel.noFaq',
        ),
      ).toBe(true);
    });
    it('should render noFAQ text when faqItems are empty and URL is not provided', () => {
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
    it('should render noFAQ text when faqItems are null and URL is not provided', () => {
      component.faqItems = null;
      component.url = '';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelContentElement = byCss('.p-overlaypanel-content');
      expect(
        overlayPanelContentElement.nativeElement.innerText.includes(
          'infrabel.noFaq',
        ),
      ).toBe(true);
    });
    it('should render noFAQ text when faqItems are undefined and URL is not provided', () => {
      component.faqItems = undefined;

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
});
