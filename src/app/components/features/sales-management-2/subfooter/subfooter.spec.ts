import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subfooter } from './subfooter';

describe('Subfooter', () => {
  let component: Subfooter;
  let fixture: ComponentFixture<Subfooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subfooter],
    }).compileComponents();

    fixture = TestBed.createComponent(Subfooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
