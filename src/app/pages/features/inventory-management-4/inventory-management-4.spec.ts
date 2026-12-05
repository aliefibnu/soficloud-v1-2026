import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { InventoryManagement4 } from './inventory-management-4';

describe('InventoryManagement4', () => {
  let component: InventoryManagement4;
  let fixture: ComponentFixture<InventoryManagement4>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [InventoryManagement4],
      providers: [provideTranslateService({ fallbackLang: 'en', lang: 'en' })],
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

  it('should render the feature component slots including the new strengths section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-inventory-management-4-hero')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-overview')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-four-main-strengths')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-further-control')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-capabilities')).toBeTruthy();
    expect(compiled.querySelector('app-inventory-management-4-subfooter')).toBeTruthy();

    expect(compiled.querySelector('#four-main-strengths-heading')).toBeTruthy();
    expect(compiled.querySelector('#further-control-heading')).toBeTruthy();
  });

  it('should scroll to the top on initialization in the browser when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
