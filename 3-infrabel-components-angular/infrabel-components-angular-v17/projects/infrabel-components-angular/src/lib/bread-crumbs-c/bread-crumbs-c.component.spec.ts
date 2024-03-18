import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadCrumbsCComponent } from './bread-crumbs-c.component';

describe('BreadCrumbsCComponent', () => {
  let component: BreadCrumbsCComponent;
  let fixture: ComponentFixture<BreadCrumbsCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadCrumbsCComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BreadCrumbsCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
