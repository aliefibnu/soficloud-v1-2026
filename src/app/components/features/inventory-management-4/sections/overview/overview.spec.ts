import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventoryManagement4Overview } from './overview';

describe('InventoryManagement4Overview', () => {
  let fixture: ComponentFixture<InventoryManagement4Overview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4Overview],
    }).compileComponents();

    fixture = TestBed.createComponent(InventoryManagement4Overview);
    fixture.detectChanges();
  });

  it('should create an empty overview scaffold', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toBe('');
  });
});
