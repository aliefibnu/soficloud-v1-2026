import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ProcurementSubpage3Subfooter } from './subfooter';

describe('ProcurementSubpage3Subfooter', () => {
  let fixture: ComponentFixture<ProcurementSubpage3Subfooter>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcurementSubpage3Subfooter],
      providers: [
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      PROCUREMENT_MANAGEMENT_3: {
        SUBPAGE_3_SUBFOOTER: {
          TITLE: 'Lihat bagaimana pembelian perusahaan dikendalikan dari demand hingga payment.',
          DESCRIPTION:
            'Diskusikan alur MRP, sourcing supplier, approval, receiving, invoice, dan Procure-to-Pay Tracking bersama tim SOFICloud.',
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(ProcurementSubpage3Subfooter);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('renders the reference heading and subtitle', () => {
    const heading = fixture.debugElement.query(By.css('h2#subfooter-heading'));
    const subtitle = fixture.debugElement.query(By.css('p'));

    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Lihat bagaimana pembelian perusahaan dikendalikan dari demand hingga payment.',
    );
    expect(subtitle.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Diskusikan alur MRP, sourcing supplier, approval, receiving, invoice, dan Procure-to-Pay Tracking bersama tim SOFICloud.',
    );
  });

  it('marks the top divider as decorative', () => {
    const divider = fixture.debugElement.query(By.css('[data-testid="subfooter-divider"]'));

    expect(divider.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(divider.nativeElement.classList.contains('bg-[#365AD2]')).toBe(true);
  });
});
