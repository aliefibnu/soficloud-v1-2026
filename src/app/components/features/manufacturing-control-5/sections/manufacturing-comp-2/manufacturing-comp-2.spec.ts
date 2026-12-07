import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ManufacturingComp2 } from './manufacturing-comp-2';

const ID_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    MANUFACTURING_COMP_2: {
      TITLE_LINE_1: 'Kontrol Produksi',
      TITLE_LINE_2: 'Sampai Ke Detailnya',
      SUBTITLE:
        'Dua belas ringkasan kemampuan untuk mendukung pekerjaan PPIC, produksi, gudang, quality, dan cost accounting.',
      CARDS: {
        BOM_ROUTING: {
          TITLE: 'BOM & Routing\nManagement',
          DESCRIPTION:
            'Tetapkan struktur material, tahapan proses, work centre, mesin, waktu, dan standard cost.',
        },
        VERSION_MATERIAL: {
          TITLE: 'Version & Material\nSubstitution',
          DESCRIPTION:
            'Kelola versi BOM, effective date, konversi satuan, serta pilihan material pengganti.',
        },
        SO_UNPLANNED: {
          TITLE: 'SO Unplanned & Planning\nWizard',
          DESCRIPTION:
            'Kelompokkan demand yang belum dijadwalkan dan ubah menjadi rencana serta Manufacturing Order.',
        },
        MACHINE_CAPACITY: {
          TITLE: 'Machine Capacity & Daily\nScheduling',
          DESCRIPTION: 'Atur kapasitas, kalender, shift, mesin, quantity harian, dan due date.',
        },
        INSTANT_MATERIAL: {
          TITLE: 'Instant Material\nAvailability',
          DESCRIPTION:
            'Periksa kebutuhan BOM dengan informasi available, reserved, incoming, shortage, dan substitute.',
        },
        MATERIAL_BOOKING: {
          TITLE: 'Material Booking &\nProcurement',
          DESCRIPTION:
            'Reservasikan kebutuhan per MO dan teruskan shortage menjadi proses pembelian.',
        },
        MANUFACTURING_ORDER: {
          TITLE: 'Manufacturing Order\nControl',
          DESCRIPTION:
            'Pantau order produksi, routing, progress, planned versus actual, dan status completion.',
        },
        SHOP_FLOOR: {
          TITLE: 'Shop Floor & WIP\nTracking',
          DESCRIPTION:
            'Catat material issue dan return, waktu kerja, output, serta perpindahan WIP antarproses.',
        },
        QUALITY_LOSS: {
          TITLE: 'Quality & Production Loss\nControl',
          DESCRIPTION: 'Pantau good output, NG, rework, scrap, serta loss selama proses produksi.',
        },
        LOT_TRACEABILITY: {
          TITLE: 'Lot & Production\nTraceability',
          DESCRIPTION:
            'Telusuri hubungan raw material, WIP, finished goods, dan lot hasil produksi.',
        },
        STANDARD_COST: {
          TITLE: 'Standard Cost & Automatic\nJournal',
          DESCRIPTION:
            'Akumulasikan material, labour, dan overhead menjadi WIP serta FG beserta jurnal terkait.',
        },
        ACTUAL_COST: {
          TITLE: 'Actual Cost & Variance\nAnalysis',
          DESCRIPTION:
            'Bandingkan biaya aktual dengan standard dan evaluasi variance, HPP, serta profitabilitas.',
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    MANUFACTURING_COMP_2: {
      TITLE_LINE_1: 'Production Control',
      TITLE_LINE_2: 'Down to Every Detail',
      SUBTITLE:
        'Twelve core capabilities supporting PPIC, production, warehouse, quality, and cost accounting.',
      CARDS: {
        BOM_ROUTING: {
          TITLE: 'BOM & Routing\nManagement',
          DESCRIPTION:
            'Define material structures, process stages, work centres, machines, times, and standard costs.',
        },
        VERSION_MATERIAL: {
          TITLE: 'Version & Material\nSubstitution',
          DESCRIPTION:
            'Manage BOM versions, effective dates, unit conversions, and substitute material options.',
        },
        SO_UNPLANNED: {
          TITLE: 'SO Unplanned & Planning\nWizard',
          DESCRIPTION:
            'Group unscheduled demand and convert it into production plans and Manufacturing Orders.',
        },
        MACHINE_CAPACITY: {
          TITLE: 'Machine Capacity & Daily\nScheduling',
          DESCRIPTION:
            'Configure capacities, calendars, shifts, machines, daily quantities, and due dates.',
        },
        INSTANT_MATERIAL: {
          TITLE: 'Instant Material\nAvailability',
          DESCRIPTION:
            'Check BOM requirements with available, reserved, incoming, shortage, and substitute details.',
        },
        MATERIAL_BOOKING: {
          TITLE: 'Material Booking &\nProcurement',
          DESCRIPTION:
            'Reserve material needs per MO and route shortages directly into purchasing.',
        },
        MANUFACTURING_ORDER: {
          TITLE: 'Manufacturing Order\nControl',
          DESCRIPTION:
            'Monitor production orders, routings, progress, planned versus actuals, and completion status.',
        },
        SHOP_FLOOR: {
          TITLE: 'Shop Floor & WIP\nTracking',
          DESCRIPTION:
            'Record material issues and returns, labor hours, output, and inter-process WIP movements.',
        },
        QUALITY_LOSS: {
          TITLE: 'Quality & Production Loss\nControl',
          DESCRIPTION:
            'Track good output, NG, rework, scrap, and losses throughout production.',
        },
        LOT_TRACEABILITY: {
          TITLE: 'Lot & Production\nTraceability',
          DESCRIPTION:
            'Trace relationships across raw materials, WIP, finished goods, and production lots.',
        },
        STANDARD_COST: {
          TITLE: 'Standard Cost & Automatic\nJournal',
          DESCRIPTION:
            'Accumulate material, labor, and overhead into WIP and finished goods with automated journals.',
        },
        ACTUAL_COST: {
          TITLE: 'Actual Cost & Variance\nAnalysis',
          DESCRIPTION:
            'Compare actual costs against standards and evaluate variances, COGS, and profitability.',
        },
      },
    },
  },
};

describe('ManufacturingComp2', () => {
  let component: ManufacturingComp2;
  let fixture: ComponentFixture<ManufacturingComp2>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManufacturingComp2],
      providers: [
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', ID_TRANSLATIONS);
    translateService.setTranslation('en', EN_TRANSLATIONS);
    translateService.use('id');

    fixture = TestBed.createComponent(ManufacturingComp2);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the accessible section heading and all 12 capability cards', () => {
    const section = fixture.debugElement.query(By.css('#manufacturing-comp-2'));
    const heading = fixture.debugElement.query(By.css('#manufacturing-comp-2-heading'));
    const cards = fixture.debugElement.queryAll(By.css('.manufacturing-comp-2-card'));

    expect(section).toBeTruthy();
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe(
      'manufacturing-comp-2-heading',
    );
    expect(heading.nativeElement.textContent).toContain('Kontrol Produksi');
    expect(heading.nativeElement.textContent).toContain('Sampai Ke Detailnya');
    expect(cards.length).toBe(12);
    expect(cards[0].nativeElement.textContent).toContain('BOM & Routing\nManagement');
    expect(cards[8].nativeElement.textContent).toContain('Quality & Production Loss\nControl');
    expect(cards[11].nativeElement.textContent).toContain('Actual Cost & Variance\nAnalysis');
    for (const cardDe of cards) {
      const headingEl = cardDe.nativeElement.querySelector('h3') as HTMLElement;
      expect(headingEl.classList.contains('whitespace-pre-line')).toBe(true);
      expect(headingEl.textContent?.trim().split('\n').length).toBe(2);
    }
  });

  it('should render all 12 decorative illustrations with aria-hidden, lazy loading, and valid public paths', () => {
    const images = fixture.debugElement.queryAll(By.css('.manufacturing-comp-2-illustration'));

    expect(images.length).toBe(12);
    expect(
      images.map((imgDe) => imgDe.nativeElement.getAttribute('src')),
    ).toEqual([
      '/images/landing/features/5/bom-and-routing.svg',
      '/images/landing/features/5/version-and-material.svg',
      '/images/landing/features/5/SO-unplanned.svg',
      '/images/landing/features/5/machine-capacity.svg',
      '/images/landing/features/5/instant-material.svg',
      '/images/landing/features/5/material-booking.svg',
      '/images/landing/features/5/manufacturing-order.svg',
      '/images/landing/features/5/shop-floor.svg',
      '/images/landing/features/5/quality-production-loss.svg',
      '/images/landing/features/5/lot-and-production.svg',
      '/images/landing/features/5/standard-cost.svg',
      '/images/landing/features/5/actual-cost.svg',
    ]);

    for (const imgDe of images) {
      const img = imgDe.nativeElement as HTMLImageElement;
      expect(img.getAttribute('aria-hidden')).toBe('true');
      expect(img.getAttribute('alt')).toBe('');
      expect(img.getAttribute('loading')).toBe('lazy');
    }
  });

  it('should localize heading, subtitle, and card copy when switching to English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const heading = compiled.querySelector('#manufacturing-comp-2-heading');
    const subtitle = compiled.querySelector('header p');
    const cards = Array.from(compiled.querySelectorAll('.manufacturing-comp-2-card'));

    expect(heading?.textContent).toContain('Production Control');
    expect(heading?.textContent).toContain('Down to Every Detail');
    expect(subtitle?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.SUBTITLE,
    );
    expect(cards[0].querySelector('p')?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.BOM_ROUTING.DESCRIPTION,
    );
    expect(cards[11].querySelector('p')?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.ACTUAL_COST.DESCRIPTION,
    );
  });
});
