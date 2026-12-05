import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventorySubcomp1 } from './inventory-subcomp-1';

describe('InventorySubcomp1', () => {
  let fixture: ComponentFixture<InventorySubcomp1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySubcomp1],
    }).compileComponents();

    fixture = TestBed.createComponent(InventorySubcomp1);
    fixture.detectChanges();
  });

  it('should create the component scaffold', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
