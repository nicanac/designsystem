import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ActionMenuComponent } from './action-menu.component';

fdescribe('ActionMenuComponent', () => {
  let component: ActionMenuComponent;
  let fixture: ComponentFixture<ActionMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionMenuComponent, BrowserAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ActionMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 7 menuitems', () => {
    expect(component.items).toHaveLength(7);
  });

  it('should have Download PDF item', () => {
    expect(component.items.some((a) => a.label === 'Download PDF pdf(10Mb)'));
  });
});
