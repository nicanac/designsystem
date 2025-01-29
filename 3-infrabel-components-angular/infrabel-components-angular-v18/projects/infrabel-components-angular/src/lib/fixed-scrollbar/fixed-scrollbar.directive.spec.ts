// import { Component } from '@angular/core';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { NoopAnimationsModule } from '@angular/platform-browser/animations';
// import { SidebarModule } from 'primeng/sidebar';
// import { FixedScrollbarDirective } from './fixed-scrollbar.directive';

// @Component({
//   template: ` <p-sidebar
//     #sidebar
//     [infScrollDetect]="sidebar"
//     visible="true"
//   >
//     <ng-template pTemplate="content"> </ng-template>
//   </p-sidebar>`,
//   standalone: true,
//   imports: [SidebarModule, FixedScrollbarDirective],
// })
// class TestScrollDetectComponent {}

// describe('ScrollDetectDirective', () => {
//   let fixture: ComponentFixture<TestScrollDetectComponent>;
//   let component: TestScrollDetectComponent;
//   let sidebarContent: HTMLElement;

//   beforeEach(async () => {
//     TestBed.configureTestingModule({
//       imports: [
//         TestScrollDetectComponent,
//         NoopAnimationsModule,
//         SidebarModule,
//         ScrollDetectDirective,
//       ],
//     }).compileComponents();

//     fixture = TestBed.createComponent(TestScrollDetectComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//     sidebarContent = fixture.nativeElement.querySelector(
//       '.p-sidebar-content',
//     ) as HTMLElement;
//     jest
//       .spyOn(sidebarContent, 'scrollHeight', 'get')
//       .mockImplementation(() => 100);
//     jest
//       .spyOn(sidebarContent, 'scrollWidth', 'get')
//       .mockImplementation(() => 100);
//   });

//   afterEach(() => {
//     jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests
//     fixture.destroy(); // Ensure the fixture is properly destroyed
//   });

//   it('should create an instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it('should not have scrolling class by default', () => {
//     expect(sidebarContent).toBeTruthy();
//     expect(sidebarContent.classList).not.toContain('--scrolling');
//     expect(sidebarContent.classList).not.toContain('--scrolling-x');
//   });

//   const scrollBottom = async () => {
//     jest.useFakeTimers();
//     sidebarContent.scrollTo({ left: 0, top: 24 }); // dispatchEvent(new Event('scroll'));
//     sidebarContent.dispatchEvent(new Event('scroll'));
//     sidebarContent.dispatchEvent(new Event('scrollend'));
//     jest.advanceTimersByTime(100);
//     await fixture.detectChanges();
//     jest.useRealTimers();
//   };

//   const scrollReset = async () => {
//     jest.useFakeTimers();
//     sidebarContent.scrollTo({ left: 0, top: 0 });
//     sidebarContent.dispatchEvent(new Event('scroll'));
//     sidebarContent.dispatchEvent(new Event('scrollend'));
//     jest.advanceTimersByTime(100);
//     await fixture.detectChanges();
//     jest.useRealTimers();
//   };

//   const scrollRight = async () => {
//     jest.useFakeTimers();
//     sidebarContent.scrollTo({ left: 24, top: 0 });
//     sidebarContent.dispatchEvent(new Event('scroll'));
//     sidebarContent.dispatchEvent(new Event('scrollend'));
//     jest.advanceTimersByTime(100);
//     await fixture.detectChanges();
//     jest.useRealTimers();
//   };

//   it('should add scrolling class when scrolling', async () => {
//     await scrollBottom();
//     expect(sidebarContent.classList).toContain('--scrolling');
//   });

//   it('should remove scrolling class when back to top', async () => {
//     await scrollBottom();
//     await scrollReset();
//     expect(sidebarContent.classList).not.toContain('--scrolling');
//   });

//   it('should add scrolling-x class when scrolling horizontally', async () => {
//     await scrollRight();
//     expect(sidebarContent.classList).toContain('--scrolling-x');
//   });

//   it('should remove scrolling-x class when scrolling horizontally back to left', async () => {
//     await scrollRight();
//     await scrollReset();
//     expect(sidebarContent.classList).not.toContain('--scrolling-x');
//   });
// });

