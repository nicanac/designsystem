import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTagComponent } from './data-tag.component';

describe('DataTagComponent', () => {
  let component: DataTagComponent;
  let fixture: ComponentFixture<DataTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTagComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
