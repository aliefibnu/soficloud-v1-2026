import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThreeMainStrengths } from './three-main-strengths';

describe('ThreeMainStrengths', () => {
  let component: ThreeMainStrengths;
  let fixture: ComponentFixture<ThreeMainStrengths>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThreeMainStrengths],
    }).compileComponents();

    fixture = TestBed.createComponent(ThreeMainStrengths);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
