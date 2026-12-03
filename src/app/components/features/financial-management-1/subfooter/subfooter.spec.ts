import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { Subfooter } from './subfooter';

@Component({
  template: '',
})
class DummyTarget {}

describe('FinancialManagement1 Main Subfooter', () => {
  let component: Subfooter;
  let fixture: ComponentFixture<Subfooter>;
  let translateService: TranslateService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subfooter],
      providers: [
        provideRouter([{ path: 'fitur/manajemen-keuangan/lanjutan', component: DummyTarget }]),
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      FINANCIAL_MANAGEMENT_1: {
        MAIN_SUBFOOTER: {
          TITLE: 'Sistem Bisnis Terintegrasi dengan Visibilitas\ndan Accounting yang Akurat',
          DESCRIPTION:
            'SOFICloud mengintegrasikan proses transaksi bisnis, tampilan dashboard, dan pencatatan akuntansi dalam satu sistem\nuntuk memastikan setiap aktivitas tercatat dengan jelas, terkontrol, dan memberikan dampak accounting yang akurat.',
          CTA_LEARN_MORE: 'Pelajari Selengkapnya',
          CTA_SR_CONTEXT: 'alur expense, dashboard, dan integrasi akuntansi',
        },
      },
    });
    translateService.setTranslation('en', {
      FINANCIAL_MANAGEMENT_1: {
        MAIN_SUBFOOTER: {
          TITLE: 'Integrated Business System with Clear Visibility\nand Accurate Accounting',
          DESCRIPTION:
            'SOFICloud unifies business transaction workflows, dashboard visibility, and accounting entries in one system\nso every activity stays transparent, controlled, and delivers accurate accounting impact.',
          CTA_LEARN_MORE: 'Learn More',
          CTA_SR_CONTEXT: 'expense, dashboard, and accounting integration workflows',
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(Subfooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the subfooter component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section#subfooter with aria-labelledby and decorative divider below the heading', () => {
    const section = fixture.debugElement.query(By.css('section#subfooter'));
    expect(section).toBeTruthy();
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe('subfooter-heading');

    const heading = fixture.debugElement.query(By.css('h2#subfooter-heading'));
    expect(heading).toBeTruthy();
    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Sistem Bisnis Terintegrasi dengan Visibilitas dan Accounting yang Akurat',
    );

    const divider = fixture.debugElement.query(By.css('[data-testid="subfooter-divider"]'));
    expect(divider).toBeTruthy();
    expect(divider.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(divider.nativeElement.classList.contains('bg-[#365AD2]')).toBe(true);
  });

  it('should render the translated description and localized Learn More CTA link in id and en', async () => {
    const paragraph = fixture.debugElement.query(By.css('p'));
    expect(paragraph.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toContain(
      'SOFICloud mengintegrasikan proses transaksi bisnis',
    );
    expect(
      fixture.debugElement
        .query(By.css('h2#subfooter-heading'))
        .nativeElement.classList.contains('lg:whitespace-pre-line'),
    ).toBe(true);
    expect(paragraph.nativeElement.classList.contains('lg:whitespace-pre-line')).toBe(true);

    const ctaLink = fixture.debugElement.query(By.css('a[data-testid="subfooter-cta"]'));
    expect(ctaLink).toBeTruthy();
    expect(ctaLink.nativeElement.getAttribute('href')).toBe('/fitur/manajemen-keuangan/lanjutan');
    expect(ctaLink.nativeElement.textContent).toContain('Pelajari Selengkapnya');
    expect(ctaLink.query(By.css('span.sr-only'))?.nativeElement.textContent).toContain(
      'alur expense, dashboard, dan integrasi akuntansi',
    );

    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      fixture.debugElement
        .query(By.css('h2#subfooter-heading'))
        .nativeElement.textContent.replace(/\s+/g, ' ')
        .trim(),
    ).toBe('Integrated Business System with Clear Visibility and Accurate Accounting');
    expect(ctaLink.nativeElement.textContent).toContain('Learn More');
  });

  it('should navigate to /fitur/manajemen-keuangan/lanjutan when the CTA link is clicked', async () => {
    const ctaLink = fixture.debugElement.query(By.css('a[data-testid="subfooter-cta"]'));
    ctaLink.nativeElement.click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/manajemen-keuangan/lanjutan');
  });
});
