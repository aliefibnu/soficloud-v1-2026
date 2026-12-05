import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventoryManagement4Hero } from './hero';

describe('InventoryManagement4Hero', () => {
  let fixture: ComponentFixture<InventoryManagement4Hero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4Hero],
    }).compileComponents();

    fixture = TestBed.createComponent(InventoryManagement4Hero);
    fixture.detectChanges();
  });

  it('should create an empty hero scaffold', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toBe('');
  });
});
