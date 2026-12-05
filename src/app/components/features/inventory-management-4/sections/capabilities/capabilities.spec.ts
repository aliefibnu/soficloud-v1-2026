import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventoryManagement4Capabilities } from './capabilities';

describe('InventoryManagement4Capabilities', () => {
  let fixture: ComponentFixture<InventoryManagement4Capabilities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4Capabilities],
    }).compileComponents();

    fixture = TestBed.createComponent(InventoryManagement4Capabilities);
    fixture.detectChanges();
  });

  it('should create an empty capabilities scaffold', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toBe('');
  });
});
