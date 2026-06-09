import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassengerDashboardComponent } from './passenger-dashboard.component';

describe('PassengerDashboardComponent', () => {
  let component: PassengerDashboardComponent;
  let fixture: ComponentFixture<PassengerDashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PassengerDashboardComponent]
    });
    fixture = TestBed.createComponent(PassengerDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
