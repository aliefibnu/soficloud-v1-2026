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

  it('should render P2P tracking followed by timeliness', () => {
    expect(fixture.debugElement.query(By.css('app-p2p-tracking'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('app-timeliness'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#p2p-tracking'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('#timeliness'))).toBeTruthy();

    const children = Array.from(
      (fixture.nativeElement as HTMLElement).querySelector('div')?.children ?? [],
    ).map((el) => el.tagName.toLowerCase());
    expect(children).toEqual(['app-p2p-tracking', 'app-timeliness']);
  });

  it('should scroll to top on initialization when no hash is present', () => {
    scrollToSpy.mockClear();
    component.ngOnInit();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });
});
