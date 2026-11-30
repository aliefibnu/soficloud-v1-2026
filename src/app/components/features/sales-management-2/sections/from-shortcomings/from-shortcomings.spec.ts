import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FromShortcomings } from './from-shortcomings';

describe('FromShortcomings', () => {
  let component: FromShortcomings;
  let fixture: ComponentFixture<FromShortcomings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FromShortcomings],
    }).compileComponents();

    fixture = TestBed.createComponent(FromShortcomings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
