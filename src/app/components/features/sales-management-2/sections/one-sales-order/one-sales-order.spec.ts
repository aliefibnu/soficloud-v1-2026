import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OneSalesOrder } from './one-sales-order';

describe('OneSalesOrder', () => {
  let component: OneSalesOrder;
  let fixture: ComponentFixture<OneSalesOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneSalesOrder],
    }).compileComponents();

    fixture = TestBed.createComponent(OneSalesOrder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
