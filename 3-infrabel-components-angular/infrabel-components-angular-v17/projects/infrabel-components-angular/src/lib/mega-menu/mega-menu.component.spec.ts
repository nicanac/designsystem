import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MegaMenuComponent } from './mega-menu.component';
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from '@ngx-translate/core';

describe('MegaMenuComponent', () => {
  let component: MegaMenuComponent;
  let fixture: ComponentFixture<MegaMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MegaMenuComponent,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MegaMenuComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('model', []);
    fixture.detectChanges();
  });

  it('should create MegaMenuComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('isHeader Attribute', () => {
    it('should render "inf-nav" component with "isHeader" attribute', () => {
      const infNavElement: HTMLElement =
        fixture.nativeElement.querySelector('inf-nav');

      expect(infNavElement).toBeTruthy();
      expect(infNavElement.hasAttribute('isHeader')).toBeTruthy();
    });
  });

  describe('classPrefix attribute', () => {
    it('should render "inf-nav" component with the given "classPrefix" attribute', () => {
      const infNavElement: HTMLElement =
        fixture.nativeElement.querySelector('inf-nav');
      const expectedClassPrefix = 'header-menu';

      expect(infNavElement).toBeTruthy();
      expect(infNavElement.getAttribute('classPrefix')).toBe(
        expectedClassPrefix,
      );
    });
  });
});
