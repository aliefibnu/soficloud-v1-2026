import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventorySubcomp2 } from './inventory-subcomp-2';

describe('InventorySubcomp2', () => {
  let fixture: ComponentFixture<InventorySubcomp2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySubcomp2],
    }).compileComponents();

    fixture = TestBed.createComponent(InventorySubcomp2);
    fixture.detectChanges();
  });

  it('should create the component scaffold', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
