import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventorySubcomp3 } from './inventory-subcomp-3';

describe('InventorySubcomp3', () => {
  let fixture: ComponentFixture<InventorySubcomp3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySubcomp3],
    }).compileComponents();

    fixture = TestBed.createComponent(InventorySubcomp3);
    fixture.detectChanges();
  });

  it('should create the component scaffold', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
