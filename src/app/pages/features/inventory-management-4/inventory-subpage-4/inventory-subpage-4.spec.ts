import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService } from '@ngx-translate/core';
import { InventorySubpage4 } from './inventory-subpage-4';

describe('InventorySubpage4', () => {
  let component: InventorySubpage4;
  let fixture: ComponentFixture<InventorySubpage4>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [InventorySubpage4],
      providers: [provideTranslateService({ fallbackLang: 'id', lang: 'id' })],
    }).compileComponents();

    fixture = TestBed.createComponent(InventorySubpage4);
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

  it('should render the three inventory subcomponents in order', () => {
    const selectors = [
      'app-inventory-subcomp-1',
      'app-inventory-subcomp-2',
      'app-inventory-subcomp-3',
    ];

    for (const selector of selectors) {
      expect(fixture.debugElement.query(By.css(selector))).toBeTruthy();
    }

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).firstElementChild?.children ?? [],
    ).map((element) => element.tagName.toLowerCase());
    expect(children).toEqual(['div', 'app-inventory-subcomp-3']);

    const gradientBand = fixture.debugElement.query(By.css('[data-gradient-band]'));
    expect(gradientBand.nativeElement.classList.contains('inventory-gradient-band')).toBe(true);
    const bandChildren = Array.from((gradientBand.nativeElement as HTMLElement).children).map(
      (element) => element.tagName.toLowerCase(),
    );
    expect(bandChildren).toEqual(['app-inventory-subcomp-1', 'app-inventory-subcomp-2']);
    expect(fixture.debugElement.query(By.css('#inventory-location-health'))).toBeTruthy();
  });

  it('should scroll to the top on initialization when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
