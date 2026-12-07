import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventorySubcomp3 } from './inventory-subcomp-3';

const ID_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    INVENTORY_SUBCOMP_3: {
      TITLE: 'Stock position, workload, dan exception dalam\nsatu management view',
      SUBTITLE:
        'Management dapat melihat accuracy, incoming activity, pending picking, open transfer, dan kebutuhan replenishment secara ringkas.',
      DASHBOARD_EYEBROW: 'INVENTORY DASHBOARD',
      DASHBOARD_TITLE: 'All Warehouse – Juli 2026',
      UPDATED_AT: 'Update 08.30',
      KPIS_ARIA_LABEL: 'Ringkasan posisi stok dan akurasi seluruh gudang',
      KPIS: {
        TOTAL_STOCK_UNITS: {
          LABEL: 'TOTAL STOCK UNITS',
          VALUE: '12,480',
          CAPTION: 'Consolidated',
        },
        ALLOCATED: {
          LABEL: 'ALLOCATED',
          VALUE: '1,240',
          CAPTION: 'Reserved demand',
        },
        INCOMING: {
          LABEL: 'INCOMING',
          VALUE: '860',
          CAPTION: 'Open inbound',
        },
        BELOW_MIN_STOCK: {
          LABEL: 'BELOW MIN STOCK',
          VALUE: '320',
          CAPTION: 'Action required',
        },
        STOCK_ACCURACY: {
          LABEL: 'STOCK ACCURACY',
          VALUE: '98.6%',
          CAPTION: 'Latest count',
        },
      },
      WORKLOAD: {
        EYEBROW: 'WAREHOUSE ACTIVITY',
        TITLE: 'Current workload',
        LIST_ARIA_LABEL: 'Beban kerja aktivitas gudang saat ini',
        ITEMS: {
          PENDING_RECEIVING: 'Pending Receiving',
          PENDING_PICKING: 'Pending Picking',
          OPEN_TRANSFER: 'Open Transfer',
        },
      },
      EXCEPTIONS: {
        EYEBROW: 'ATTENTION REQUIRED',
        TITLE: 'Inventory exception',
        LIST_ARIA_LABEL: 'Daftar exception persediaan yang memerlukan perhatian',
        ITEMS: {
          BELOW_MIN_STOCK: {
            TITLE: '320 items below minimum stock',
            ACTION: 'Review replenishment',
          },
          OPEN_ADJUSTMENT: {
            TITLE: '9 adjustment document open',
            ACTION: 'Complete approval',
          },
          SLOW_MOVING_ITEMS: {
            TITLE: '184 slow-moving items',
            ACTION: 'Review analysis',
          },
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    INVENTORY_SUBCOMP_3: {
      ...ID_TRANSLATIONS.INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3,
      TITLE: 'Stock position, workload, and exceptions in\none management view',
      SUBTITLE:
        'Management can review accuracy, incoming activity, pending picking, open transfers, and replenishment needs at a glance.',
      DASHBOARD_TITLE: 'All Warehouse – July 2026',
    },
  },
};

describe('InventorySubcomp3', () => {
  let component: InventorySubcomp3;
  let fixture: ComponentFixture<InventorySubcomp3>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySubcomp3],
      providers: [provideTranslateService({ fallbackLang: 'id', lang: 'id' })],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', ID_TRANSLATIONS);
    translateService.setTranslation('en', EN_TRANSLATIONS);
    translateService.use('id');

    fixture = TestBed.createComponent(InventorySubcomp3);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the dashboard header, five KPI cards, workload bars, and inventory exceptions', () => {
    const section = fixture.debugElement.query(By.css('section#inventory-management-view'));
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe(
      'inventory-subcomp-3-heading',
    );
    expect(
      fixture.debugElement.query(By.css('#inventory-subcomp-3-heading')).nativeElement.textContent,
    ).toContain('Stock position, workload, dan exception dalam');
    expect(fixture.nativeElement.textContent).toContain('INVENTORY DASHBOARD');
    expect(fixture.nativeElement.textContent).toContain('All Warehouse – Juli 2026');
    expect(fixture.nativeElement.textContent).toContain('Update 08.30');

    const kpiCards = Array.from(
      fixture.nativeElement.querySelectorAll('.inventory-kpi-card'),
    ) as HTMLElement[];
    expect(kpiCards).toHaveLength(5);
    expect(
      kpiCards.map((card) => card.textContent?.replace(/\s+/g, ' ').trim()),
    ).toEqual([
      'TOTAL STOCK UNITS 12,480 Consolidated',
      'ALLOCATED 1,240 Reserved demand',
      'INCOMING 860 Open inbound',
      'BELOW MIN STOCK 320 Action required',
      'STOCK ACCURACY 98.6% Latest count',
    ]);

    const workloadRows = Array.from(
      fixture.nativeElement.querySelectorAll('.inventory-workload-row'),
    ) as HTMLLIElement[];
    expect(workloadRows).toHaveLength(3);
    expect(
      workloadRows.map((row) => {
        const label = row.querySelector('span')?.textContent?.trim();
        const progress = row.querySelector('progress');
        const count = row.querySelectorAll('span')[1]?.textContent?.trim();
        return {
          label,
          value: progress?.value,
          max: progress?.max,
          valuetext: progress?.getAttribute('aria-valuetext'),
          labelledby: progress?.getAttribute('aria-labelledby'),
          count,
        };
      }),
    ).toEqual([
      {
        label: 'Pending Receiving',
        value: 73,
        max: 100,
        valuetext: '34',
        labelledby: 'workload-pending-receiving',
        count: '34',
      },
      {
        label: 'Pending Picking',
        value: 60,
        max: 100,
        valuetext: '28',
        labelledby: 'workload-pending-picking',
        count: '28',
      },
      {
        label: 'Open Transfer',
        value: 27,
        max: 100,
        valuetext: '6',
        labelledby: 'workload-open-transfer',
        count: '6',
      },
    ]);
    expect(component.workloadItems).toHaveLength(3);

    const exceptions = Array.from(
      fixture.nativeElement.querySelectorAll('.inventory-exception-item'),
    ) as HTMLLIElement[];
    expect(exceptions).toHaveLength(3);
    expect(
      fixture.nativeElement.querySelectorAll('.exception-status-bar[aria-hidden="true"]'),
    ).toHaveLength(3);
    expect(
      exceptions.map((item) => item.textContent?.replace(/\s+/g, ' ').trim()),
    ).toEqual([
      '320 items below minimum stock Review replenishment',
      '9 adjustment document open Complete approval',
      '184 slow-moving items Review analysis',
    ]);
  });

  it('should render the localized English heading, subtitle, and dashboard title', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      fixture.debugElement.query(By.css('#inventory-subcomp-3-heading')).nativeElement.textContent,
    ).toContain('Stock position, workload, and exceptions in');
    expect(fixture.debugElement.query(By.css('header p')).nativeElement.textContent).toContain(
      'Management can review accuracy',
    );
    expect(
      fixture.debugElement.query(By.css('#inventory-dashboard-title')).nativeElement.textContent,
    ).toContain('All Warehouse – July 2026');
  });
});
