import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FunctionalDepth } from './functional-depth';

describe('FunctionalDepth', () => {
  let component: FunctionalDepth;
  let fixture: ComponentFixture<FunctionalDepth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FunctionalDepth],
    }).compileComponents();

    fixture = TestBed.createComponent(FunctionalDepth);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
