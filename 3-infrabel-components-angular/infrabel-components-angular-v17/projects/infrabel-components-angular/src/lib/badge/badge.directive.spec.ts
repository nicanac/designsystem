import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from 'primeng/button';
import { InfBadgeDirective } from './badge.directive';

@Component({
  template: ` <p-button
    infBadge
    [value]="value"
    #btn
  >
  </p-button>`,
  standalone: true,
  imports: [Button, InfBadgeDirective],
})
class TestBadgeComponent {
  @ViewChild('btn') btn: Button;
  value = '3';
}
describe('BadgeDirective', () => {
  let fixture: ComponentFixture<TestBadgeComponent>;
  let component: TestBadgeComponent;

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [InfBadgeDirective, TestBadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create a test component instance with default state', () => {
    expect(component).toBeTruthy();
    expect(fqs('.p-badge')).toBeTruthy();
  });

  it('should display 99+ value', async () => {
    component.value = '100';
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fqs('.p-badge').innerText).toBe('99+');
  });

  it('should hide the badge', async () => {
    component.value = '0';
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fqs('.hidden')).toBeTruthy();
  });
});
