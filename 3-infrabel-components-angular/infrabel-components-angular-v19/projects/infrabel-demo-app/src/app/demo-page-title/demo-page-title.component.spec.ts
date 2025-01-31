import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoPageTitleComponent } from './demo-page-title.component';

describe('DemoPageTitleComponent', () => {
  let component: DemoPageTitleComponent;
  let fixture: ComponentFixture<DemoPageTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemoPageTitleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DemoPageTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

