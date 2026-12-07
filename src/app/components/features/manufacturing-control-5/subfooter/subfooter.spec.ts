import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ManufacturingControl5Subfooter } from './subfooter';

@Component({ template: '' })
class DummyManufacturingSubpage {}

describe('ManufacturingControl5Subfooter', () => {
  let fixture: ComponentFixture<ManufacturingControl5Subfooter>;
  let translateService: TranslateService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManufacturingControl5Subfooter],
      providers: [
        provideRouter([
          { path: 'fitur/kontrol-manufaktur/lanjutan', component: DummyManufacturingSubpage },
        ]),
        provideTranslateService({ fallbackLang: 'id', lang: 'id' }),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      MANUFACTURING_CONTROL_5: {
        MAIN_SUBFOOTER: {
          TITLE: 'Integrasi dan Kontrol Produksi dari\nPerencanaan hingga Profitabilitas',
          DESCRIPTION:
            'SOFICloud mengintegrasikan proses produksi dari perencanaan hingga pengendalian kualitas dan\nbiaya untuk memantau hasil serta profitabilitas bisnis.',
          CTA_LEARN_MORE: 'Pelajari Selengkapnya',
        },
      },
    });
    translateService.setTranslation('en', {
      MANUFACTURING_CONTROL_5: {
        MAIN_SUBFOOTER: {
          TITLE: 'Production Integration and Control from\nPlanning to Profitability',
          DESCRIPTION:
            'SOFICloud integrates production processes from planning through quality and\ncost control to monitor outcomes and business profitability.',
          CTA_LEARN_MORE: 'Learn More',
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(ManufacturingControl5Subfooter);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the accessible manufacturing subfooter and reference copy', () => {
    expect(fixture.componentInstance).toBeTruthy();

    const section = fixture.debugElement.query(By.css('section#manufacturing-control-5-subfooter'));
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe(
      'manufacturing-control-5-subfooter-heading',
    );

    const heading = fixture.debugElement.query(
      By.css('h2#manufacturing-control-5-subfooter-heading'),
    );
    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Integrasi dan Kontrol Produksi dari Perencanaan hingga Profitabilitas',
    );
    expect(heading.nativeElement.classList.contains('lg:whitespace-pre-line')).toBe(true);

    const divider = fixture.debugElement.query(
      By.css('[data-testid="manufacturing-subfooter-divider"]'),
    );
    expect(divider.nativeElement.getAttribute('aria-hidden')).toBe('true');

    const description = fixture.debugElement.query(By.css('p'));
    expect(description.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'SOFICloud mengintegrasikan proses produksi dari perencanaan hingga pengendalian kualitas dan biaya untuk memantau hasil serta profitabilitas bisnis.',
    );

    const cta = fixture.debugElement.query(By.css('[data-testid="manufacturing-subfooter-cta"]'));
    expect(cta.nativeElement.textContent.trim()).toBe('Pelajari Selengkapnya');
    expect(cta.nativeElement.getAttribute('href')).toBe('/fitur/kontrol-manufaktur/lanjutan');
  });

  it('should render localized copy when the active language changes to English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const heading = fixture.debugElement.query(
      By.css('h2#manufacturing-control-5-subfooter-heading'),
    );
    const description = fixture.debugElement.query(By.css('p'));
    const cta = fixture.debugElement.query(By.css('[data-testid="manufacturing-subfooter-cta"]'));

    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Production Integration and Control from Planning to Profitability',
    );
    expect(description.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'SOFICloud integrates production processes from planning through quality and cost control to monitor outcomes and business profitability.',
    );
    expect(cta.nativeElement.textContent.trim()).toBe('Learn More');
  });

  it('should navigate to the manufacturing subpage when the CTA is activated', async () => {
    fixture.debugElement
      .query(By.css('[data-testid="manufacturing-subfooter-cta"]'))
      .nativeElement.click();
    await fixture.whenStable();
    expect(router.url).toBe('/fitur/kontrol-manufaktur/lanjutan');
  });
});
