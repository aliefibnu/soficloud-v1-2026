import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventoryManagement4Subfooter } from './subfooter';

describe('InventoryManagement4Subfooter', () => {
  let fixture: ComponentFixture<InventoryManagement4Subfooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4Subfooter],
    }).compileComponents();

    fixture = TestBed.createComponent(InventoryManagement4Subfooter);
    fixture.detectChanges();
  });

  it('should create an empty subfooter scaffold', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toBe('');
  });
});
