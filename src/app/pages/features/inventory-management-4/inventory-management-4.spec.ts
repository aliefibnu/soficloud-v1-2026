import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventoryManagement4 } from './inventory-management-4';

describe('InventoryManagement4', () => {
  let component: InventoryManagement4;
  let fixture: ComponentFixture<InventoryManagement4>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [InventoryManagement4],
    }).compileComponents();

    fixture = TestBed.createComponent(InventoryManagement4);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    scrollToSpy.mockRestore();
  });

  it('should create the page shell', () => {
    expect(component).toBeTruthy();
  });

  it('should render all four empty feature component slots', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-inventory-management-4-hero')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-overview')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-capabilities')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-subfooter')).toBeTruthy();

    const renderedText = compiled.textContent?.trim() ?? '';
    expect(renderedText).toBe('');
  });

  it('should scroll to the top on initialization in the browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
