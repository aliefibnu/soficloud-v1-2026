import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { OneSalesOrder } from './one-sales-order';

describe('OneSalesOrder', () => {
  let component: OneSalesOrder;
  let fixture: ComponentFixture<OneSalesOrder>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneSalesOrder],
      providers: [
        provideTranslateService({
          fallbackLang: 'id',
          lang: 'id',
        }),
      ],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', {
      SALES_MANAGEMENT_2: {
        ONE_SALES_ORDER: {
          TITLE: 'Satu Sales Order\nEmpat Perspektif Management',
          SUBTITLE:
            'Commercial, operation, logistics, dan finance membaca order yang sama tanpa kehilangan hubungan antarproses.',
          HEADER_TAG: 'SALES ORDER  •  SO-2609-0182',
          CUSTOMER_NAME: 'PT Nusantara Manufacturing',
          CARDS: {
            ORDER: {
              TAG: 'ORDER',
              TITLE: 'Commercial',
              METRICS: {
                M1: { LABEL: 'Order value', VALUE: 'Rp428 Jt' },
                M2: { LABEL: 'Price category', VALUE: 'Industrial A' },
                M3: { LABEL: 'Est. margin', VALUE: '24.8%' },
                M4: { LABEL: 'Requested date', VALUE: '18 Sep' },
              },
            },
            FULFILLMENT: {
              TAG: 'FULFILLMENT',
              TITLE: 'Inventory & Production',
              METRICS: {
                M1: { LABEL: 'FG available', VALUE: '18 unit' },
                M2: { LABEL: 'Reserved', VALUE: '18 unit' },
                M3: { LABEL: 'Outstanding', VALUE: '7 unit' },
                M4: { LABEL: 'Production', VALUE: 'In planning' },
              },
            },
            LOGISTICS: {
              TAG: 'LOGISTICS',
              TITLE: 'Shipment & Delivery',
              METRICS: {
                M1: { LABEL: 'Packing', VALUE: 'Draft' },
                M2: { LABEL: 'Container', VALUE: '1 × 20 FT' },
                M3: { LABEL: 'Shipment ref.', VALUE: 'Pending' },
                M4: { LABEL: 'Delivery', VALUE: 'Scheduled' },
              },
            },
            FINANCIAL: {
              TAG: 'FINANCIAL',
              TITLE: 'Billing & Collection',
              METRICS: {
                M1: { LABEL: 'Invoice', VALUE: 'Not issued' },
                M2: { LABEL: 'Outstanding AR', VALUE: 'Rp0' },
                M3: { LABEL: 'Amount paid', VALUE: 'Prepaid 20%' },
                M4: { LABEL: 'Credit exposure', VALUE: 'Within limit' },
              },
            },
          },
        },
      },
    });
    translateService.use('id');

    fixture = TestBed.createComponent(OneSalesOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render centered #FDFDFD heading and subtitle, sales order header bar, and 4 management perspective cards', () => {
    const header = fixture.debugElement.query(By.css('header')).nativeElement as HTMLElement;
    const heading = fixture.debugElement.query(By.css('#one-sales-order-heading'))
      .nativeElement as HTMLElement;
    const subtitle = fixture.debugElement.query(By.css('header p')).nativeElement as HTMLElement;
    const cards = fixture.debugElement.queryAll(By.css('.perspective-card'));
    const nativeEl = fixture.nativeElement as HTMLElement;

    expect(header.classList.contains('text-center')).toBe(true);
    expect(heading.classList.contains('text-[#FDFDFD]')).toBe(true);
    expect(subtitle.classList.contains('text-[#FDFDFD]')).toBe(true);
    expect(heading.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Satu Sales Order Empat Perspektif Management',
    );
    expect(nativeEl.textContent).toContain('SO-2609-0182');
    expect(nativeEl.textContent).toContain('PT Nusantara Manufacturing');
    expect(cards.length).toBe(4);
    expect(cards[0].nativeElement.textContent).toContain('Commercial');
    expect(cards[1].nativeElement.textContent).toContain('Inventory & Production');
    expect(cards[2].nativeElement.textContent).toContain('Shipment & Delivery');
    expect(cards[3].nativeElement.textContent).toContain('Billing & Collection');
  });

  it('should render 16 split-underline metric rows across the 4 cards', () => {
    const terms = fixture.debugElement.queryAll(By.css('dl dt.metric-split-cell'));
    const values = fixture.debugElement.queryAll(By.css('dl dd.metric-split-cell'));

    expect(terms.length).toBe(16);
    expect(values.length).toBe(16);
    expect(values[0].nativeElement.textContent.trim()).toBe('Rp428 Jt');
    expect(values[15].nativeElement.textContent.trim()).toBe('Within limit');
  });
});
