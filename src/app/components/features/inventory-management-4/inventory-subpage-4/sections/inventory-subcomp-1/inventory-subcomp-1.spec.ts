import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventorySubcomp1 } from './inventory-subcomp-1';

const ID_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    INVENTORY_SUBCOMP_1: {
      TITLE: 'Telusuri perjalanan satu item dari receiving\nsampai shipment',
      SUBTITLE:
        'Setiap movement tetap membawa referensi dokumen, quantity, lokasi asal, lokasi tujuan, dan status terakhir.',
      JOURNEY_EYEBROW: 'ITEM JOURNEY',
      ITEM_NAME: 'AC Compressor AWS',
      STEPS_ARIA_LABEL: 'Tahapan perjalanan item dari receiving hingga shipment',
      STEPS: {
        PRODUCTION_SOURCE: { TITLE: 'PO / Production', DETAIL: 'Source' },
        GOODS_RECEIPT: { TITLE: 'Goods Receipt', DETAIL: 'GRN-260845' },
        WAREHOUSE: { TITLE: 'Warehouse', DETAIL: 'Batam Main' },
        STORAGE: { TITLE: 'Storage', DETAIL: 'R03-L02-G04-902' },
        INTERNAL_TRANSFER: { TITLE: 'Internal Transfer', DETAIL: 'WHL-260901' },
        ALLOCATION: { TITLE: 'Allocation', DETAIL: '12 PCS' },
        PICKING: { TITLE: 'Picking', DETAIL: 'Pending' },
        SHIPMENT_ISSUE: { TITLE: 'Shipment / Issue', DETAIL: 'Next' },
      },
      SUMMARY_ARIA_LABEL: 'Ringkasan permintaan, penerimaan, dan pembayaran',
      SUMMARY: {
        PURCHASE_REQUISITION: { LABEL: 'PR-260908', VALUE: 'Purchase Requisition' },
        PO_VALUE: { LABEL: 'PO VALUE', VALUE: 'Rp96 Jt' },
        RECEIVED: { LABEL: 'RECEIVED', VALUE: '100%' },
        PAID: { LABEL: 'PAID', VALUE: 'Rp96 Jt' },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    INVENTORY_SUBCOMP_1: {
      ...ID_TRANSLATIONS.INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1,
      TITLE: "Trace one item's journey from receiving\nthrough shipment",
      SUBTITLE:
        'Every movement carries its document reference, quantity, source location, destination location, and latest status.',
      JOURNEY_EYEBROW: 'ITEM JOURNEY',
      STEPS_ARIA_LABEL: 'Item journey steps from receiving through shipment',
      SUMMARY_ARIA_LABEL: 'Purchase, receipt, and payment summary',
    },
  },
};

describe('InventorySubcomp1', () => {
  let component: InventorySubcomp1;
  let fixture: ComponentFixture<InventorySubcomp1>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySubcomp1],
      providers: [provideTranslateService({ fallbackLang: 'id', lang: 'id' })],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', ID_TRANSLATIONS);
    translateService.setTranslation('en', EN_TRANSLATIONS);
    translateService.use('id');

    fixture = TestBed.createComponent(InventorySubcomp1);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the reference heading, item journey, and summary values in order', () => {
    const section = fixture.debugElement.query(By.css('section#inventory-item-journey'));
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe(
      'inventory-subcomp-1-heading',
    );
    expect(
      fixture.debugElement.query(By.css('#inventory-subcomp-1-heading')).nativeElement.textContent,
    ).toContain('Telusuri perjalanan satu item dari receiving');
    expect(
      fixture.debugElement.query(By.css('#inventory-journey-item')).nativeElement.textContent,
    ).toContain('AC Compressor AWS');

    const steps = Array.from(
      fixture.nativeElement.querySelectorAll('.inventory-journey-step-card'),
    ) as HTMLElement[];
    expect(steps).toHaveLength(8);
    expect(steps.map((step) => step.querySelector('h4')?.textContent?.trim())).toEqual([
      'PO / Production',
      'Goods Receipt',
      'Warehouse',
      'Storage',
      'Internal Transfer',
      'Allocation',
      'Picking',
      'Shipment / Issue',
    ]);

    const summaries = Array.from(
      fixture.nativeElement.querySelectorAll('dl > div'),
    ) as HTMLElement[];
    expect(summaries).toHaveLength(4);
    expect(summaries.map((summary) => summary.textContent?.replace(/\s+/g, ' ').trim())).toEqual([
      'PR-260908 Purchase Requisition',
      'PO VALUE Rp96 Jt',
      'RECEIVED 100%',
      'PAID Rp96 Jt',
    ]);
  });

  it('should render the translated English heading and subtitle', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      fixture.debugElement.query(By.css('#inventory-subcomp-1-heading')).nativeElement.textContent,
    ).toContain("Trace one item's journey from receiving");
    expect(fixture.debugElement.query(By.css('header p')).nativeElement.textContent).toContain(
      'Every movement carries its document reference',
    );
  });
});
