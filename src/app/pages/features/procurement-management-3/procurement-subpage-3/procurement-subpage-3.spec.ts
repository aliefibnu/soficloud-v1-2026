import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { ProcurementSubpage3 } from './procurement-subpage-3';

describe('ProcurementSubpage3', () => {
  let component: ProcurementSubpage3;
  let fixture: ComponentFixture<ProcurementSubpage3>;
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    await TestBed.configureTestingModule({
      imports: [ProcurementSubpage3],
      providers: [
        provideRouter([
          { path: 'fitur/manajemen-pengadaan/lanjutan', component: ProcurementSubpage3 },
        ]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/fitur/manajemen-pengadaan/lanjutan');

    fixture = TestBed.createComponent(ProcurementSubpage3);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    scrollToSpy.mockRestore();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render both sections in the gradient band followed by the subfooter', () => {
    expect(fixture.debugElement.query(By.css('app-p2p-tracking'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('app-timeliness'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('app-procurement-subpage-3-subfooter'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#p2p-tracking'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#timeliness'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#subfooter'))).toBeTruthy();

    const p2pHeader = fixture.debugElement.query(By.css('.p2p-heading'));
    const p2pHeading = fixture.debugElement.query(By.css('#p2p-tracking-heading'));
    const p2pSubtitle = p2pHeading.parent?.query(By.css('p'));
    const timelinessHeader = fixture.debugElement.query(By.css('.timeliness-header'));
    const timelinessHeading = fixture.debugElement.query(By.css('#timeliness-heading'));
    const timelinessSubtitle = fixture.debugElement.query(By.css('.timeliness-subtitle'));
    expect(p2pHeading.nativeElement.classList.contains('text-[#FDFDFD]')).toBe(true);
    expect(p2pHeader.nativeElement.classList.contains('text-center')).toBe(true);
    expect(p2pSubtitle?.nativeElement.classList.contains('text-[#FDFDFD]')).toBe(true);
    expect(timelinessHeading.nativeElement.classList.contains('text-[#FDFDFD]')).toBe(true);
    expect(timelinessHeader.nativeElement.classList.contains('text-center')).toBe(true);
    expect(timelinessSubtitle.nativeElement.classList.contains('text-[#FDFDFD]')).toBe(true);

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual(['div', 'app-procurement-subpage-3-subfooter']);

    const gradientBand = fixture.debugElement.query(By.css('[data-gradient-band]'));
    expect(gradientBand.nativeElement.classList.contains('procurement-gradient-band')).toBe(true);
    const bandChildren = Array.from((gradientBand.nativeElement as HTMLElement).children).map(
      (el) => el.tagName.toLowerCase(),
    );
    expect(bandChildren).toEqual(['app-p2p-tracking', 'app-timeliness']);
  });

  it('should scroll to top on initialization when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
