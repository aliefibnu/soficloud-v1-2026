import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { TwelveCapability } from './twelve-capability';

const ID_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    TWELVE_CAPABILITY: {
      TITLE: 'Kedalaman Fungsi Dari Perencanaan\nHingga Pembayaran',
      SUBTITLE:
        'Kapabilitas yang menghubungkan demand, sourcing, purchasing, receiving, invoice, kontrol transaksi, dan management visibility',
      CARDS: {
        MRP_DRIVEN_PURCHASE: {
          EYEBROW: 'PLAN',
          TITLE: 'MRP-Driven Purchase\nRequirement',
          DESCRIPTION:
            'Shortage material dari Manufacturing Order diteruskan sebagai purchase requirement',
        },
        MINIMUM_STOCK: {
          EYEBROW: 'REPLENISH',
          TITLE: 'Minimum Stock\nReplenishment',
          DESCRIPTION:
            'Kebutuhan pembelian terbentuk dari minimum stock atau parameter persediaan',
        },
        PURCHASE_REQUISITION: {
          EYEBROW: 'REQUEST',
          TITLE: 'Purchase Requisition\nManagement',
          DESCRIPTION:
            'PR mencatat requester, department, project, item, quantity, dan kebutuhan pembelian',
        },
        REQUEST_FOR_QUOTATION: {
          EYEBROW: 'SOURCE',
          TITLE: 'Request for\nQuotation',
          DESCRIPTION:
            'RFQ melanjutkan PR menjadi permintaan penawaran supplier yang terdokumentasi.',
        },
        QUOTATION_BID_TABULATION: {
          EYEBROW: 'COMPARE',
          TITLE: 'Quotation & Bid\nTabulation',
          DESCRIPTION:
            'Penawaran supplier dibandingkan untuk mendukung pemilihan secara transparan',
        },
        SUPPLIER_PRODUCT_MAPPING: {
          EYEBROW: 'MAP',
          TITLE: 'Supplier-Product\nMapping',
          DESCRIPTION: 'Produk dipetakan ke main atau preferred supplier untuk konsistensi sourcing',
        },
        SUPPLIER_PRODUCT_ALIAS: {
          EYEBROW: 'IDENTIFY',
          TITLE: 'Supplier Product\nAlias',
          DESCRIPTION: 'Kode atau nama produk supplier tetap terhubung ke internal item master',
        },
        PRICING_DISCOUNT_MOQ: {
          EYEBROW: 'PRICE',
          TITLE: 'Pricing, Discount &\nMOQ',
          DESCRIPTION: 'Harga per supplier mendukung quantity discount dan Minimum Order Quantity',
        },
        CREDIT_PURCHASE_TERMS: {
          EYEBROW: 'TERMS',
          TITLE: 'Credit & Purchase\nTerms',
          DESCRIPTION: 'Credit dan payment terms tersedia sebagai dasar kontrol purchasing',
        },
        PO_RECEIVING_CONTROL: {
          EYEBROW: 'RECEIVE',
          TITLE: 'PO & Receiving\nControl',
          DESCRIPTION: 'Ordered, received, dan outstanding quantity dipantau sampai level item',
        },
        PROCURE_TO_PAY_TRACKING: {
          EYEBROW: 'TRACK',
          TITLE: 'Procure-to-Pay\nTracking',
          DESCRIPTION: 'PR, RFQ, PO, GRN, Supplier Invoice, dan Payment terhubung dalam satu view',
        },
        TIMELINESS_DASHBOARD: {
          EYEBROW: 'CONTROL',
          TITLE: 'Timeliness &\nDashboard',
          DESCRIPTION: 'Late entry, approval, outstanding, delay, dan open commitment mudah dipantau',
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  PROCUREMENT_MANAGEMENT_3: {
    TWELVE_CAPABILITY: {
      TITLE: 'Functional Depth From Planning\nTo Payment',
      SUBTITLE:
        'Capabilities connecting demand, sourcing, purchasing, receiving, invoicing, transaction control, and management visibility',
      CARDS: {
        MRP_DRIVEN_PURCHASE: {
          EYEBROW: 'PLAN',
          TITLE: 'MRP-Driven Purchase\nRequirement',
          DESCRIPTION:
            'Material shortages from Manufacturing Orders are forwarded automatically as purchase requirements',
        },
        MINIMUM_STOCK: {
          EYEBROW: 'REPLENISH',
          TITLE: 'Minimum Stock\nReplenishment',
          DESCRIPTION:
            'Purchasing demand is generated from minimum stock levels or inventory parameters',
        },
        PURCHASE_REQUISITION: {
          EYEBROW: 'REQUEST',
          TITLE: 'Purchase Requisition\nManagement',
          DESCRIPTION:
            'PR records the requester, department, project, item, quantity, and purchasing need',
        },
        REQUEST_FOR_QUOTATION: {
          EYEBROW: 'SOURCE',
          TITLE: 'Request for\nQuotation',
          DESCRIPTION: 'RFQ converts PRs into structured, documented supplier quotation requests.',
        },
        QUOTATION_BID_TABULATION: {
          EYEBROW: 'COMPARE',
          TITLE: 'Quotation & Bid\nTabulation',
          DESCRIPTION:
            'Supplier quotations are compared side by side to support transparent vendor selection',
        },
        SUPPLIER_PRODUCT_MAPPING: {
          EYEBROW: 'MAP',
          TITLE: 'Supplier-Product\nMapping',
          DESCRIPTION:
            'Products are mapped to primary or preferred suppliers for consistent sourcing',
        },
        SUPPLIER_PRODUCT_ALIAS: {
          EYEBROW: 'IDENTIFY',
          TITLE: 'Supplier Product\nAlias',
          DESCRIPTION:
            'Supplier product codes and names stay linked directly to the internal item master',
        },
        PRICING_DISCOUNT_MOQ: {
          EYEBROW: 'PRICE',
          TITLE: 'Pricing, Discount &\nMOQ',
          DESCRIPTION:
            'Per-supplier pricing supports quantity discounts and Minimum Order Quantities',
        },
        CREDIT_PURCHASE_TERMS: {
          EYEBROW: 'TERMS',
          TITLE: 'Credit & Purchase\nTerms',
          DESCRIPTION: 'Credit limits and payment terms serve as the baseline for purchasing control',
        },
        PO_RECEIVING_CONTROL: {
          EYEBROW: 'RECEIVE',
          TITLE: 'PO & Receiving\nControl',
          DESCRIPTION:
            'Ordered, received, and outstanding quantities are monitored down to the item level',
        },
        PROCURE_TO_PAY_TRACKING: {
          EYEBROW: 'TRACK',
          TITLE: 'Procure-to-Pay\nTracking',
          DESCRIPTION: 'PR, RFQ, PO, GRN, Supplier Invoice, and Payment connect in one unified view',
        },
        TIMELINESS_DASHBOARD: {
          EYEBROW: 'CONTROL',
          TITLE: 'Timeliness &\nDashboard',
          DESCRIPTION:
            'Late entries, approvals, outstanding items, delays, and open commitments stay easy to monitor',
        },
      },
    },
  },
};

describe('ProcurementManagement3 TwelveCapability', () => {
  let component: TwelveCapability;
  let fixture: ComponentFixture<TwelveCapability>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TwelveCapability],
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

    fixture = TestBed.createComponent(TwelveCapability);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the twelve-capability section component', () => {
    expect(component).toBeTruthy();
  });

  it('should render section with #capabilities anchor, tabindex="-1", aria-labelledby, and calibrated scroll margins', () => {
    const section = fixture.debugElement.query(By.css('section#capabilities'));
    expect(section).toBeTruthy();
    expect(section.nativeElement.getAttribute('tabindex')).toBe('-1');
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe('capabilities-heading');
    expect(section.nativeElement.classList.contains('py-8')).toBe(true);
    expect(section.nativeElement.classList.contains('sm:py-10')).toBe(true);
    expect(section.nativeElement.classList.contains('lg:py-12')).toBe(true);
    expect(section.nativeElement.classList.contains('short:py-8')).toBe(true);
    expect(section.nativeElement.classList.contains('scroll-mt-12')).toBe(true);
    expect(section.nativeElement.classList.contains('sm:scroll-mt-14')).toBe(true);
    expect(section.nativeElement.classList.contains('lg:scroll-mt-12')).toBe(true);
    expect(section.nativeElement.classList.contains('short:scroll-mt-10')).toBe(true);

    const h2 = fixture.debugElement.query(By.css('h2#capabilities-heading'));
    expect(h2).toBeTruthy();
    expect(h2.nativeElement.textContent).toContain('Kedalaman Fungsi Dari Perencanaan');
    expect(h2.nativeElement.textContent).toContain('Hingga Pembayaran');
  });

  it('should render all 12 capability cards in order without eyebrows and with FunctionalDepth illustrations', () => {
    const cards = fixture.debugElement.queryAll(By.css('article.capability-card'));
    expect(cards.length).toBe(12);

    const expectedCards = [
      {
        title: 'MRP-Driven Purchase\nRequirement',
        description:
          'Shortage material dari Manufacturing Order diteruskan sebagai purchase requirement',
        imageSrc: '/images/landing/features/2/functional-depth/cost.svg',
      },
      {
        title: 'Minimum Stock\nReplenishment',
        description: 'Kebutuhan pembelian terbentuk dari minimum stock atau parameter persediaan',
        imageSrc: '/images/landing/features/2/functional-depth/bom.svg',
      },
      {
        title: 'Purchase Requisition\nManagement',
        description:
          'PR mencatat requester, department, project, item, quantity, dan kebutuhan pembelian',
        imageSrc: '/images/landing/features/2/functional-depth/quotation.svg',
      },
      {
        title: 'Request for\nQuotation',
        description:
          'RFQ melanjutkan PR menjadi permintaan penawaran supplier yang terdokumentasi.',
        imageSrc: '/images/landing/features/2/functional-depth/flexible.svg',
      },
      {
        title: 'Quotation & Bid\nTabulation',
        description:
          'Penawaran supplier dibandingkan untuk mendukung pemilihan secara transparan',
        imageSrc: '/images/landing/features/2/functional-depth/credit.svg',
      },
      {
        title: 'Supplier-Product\nMapping',
        description: 'Produk dipetakan ke main atau preferred supplier untuk konsistensi sourcing',
        imageSrc: '/images/landing/features/2/functional-depth/fg.svg',
      },
      {
        title: 'Supplier Product\nAlias',
        description: 'Kode atau nama produk supplier tetap terhubung ke internal item master',
        imageSrc: '/images/landing/features/2/functional-depth/so.svg',
      },
      {
        title: 'Pricing, Discount &\nMOQ',
        description: 'Harga per supplier mendukung quantity discount dan Minimum Order Quantity',
        imageSrc: '/images/landing/features/2/functional-depth/logistik.svg',
      },
      {
        title: 'Credit & Purchase\nTerms',
        description: 'Credit dan payment terms tersedia sebagai dasar kontrol purchasing',
        imageSrc: '/images/landing/features/2/functional-depth/delivery.svg',
      },
      {
        title: 'PO & Receiving\nControl',
        description: 'Ordered, received, dan outstanding quantity dipantau sampai level item',
        imageSrc: '/images/landing/features/2/functional-depth/order.svg',
      },
      {
        title: 'Procure-to-Pay\nTracking',
        description: 'PR, RFQ, PO, GRN, Supplier Invoice, dan Payment terhubung dalam satu view',
        imageSrc: '/images/landing/features/2/functional-depth/delivery.svg',
      },
      {
        title: 'Timeliness &\nDashboard',
        description: 'Late entry, approval, outstanding, delay, dan open commitment mudah dipantau',
        imageSrc: '/images/landing/features/2/functional-depth/order.svg',
      },
    ];

    cards.forEach((card, index) => {
      const eyebrow = card.query(By.css('.capability-card-eyebrow'));
      const heading = card.query(By.css('.capability-card-copy h3'))?.nativeElement as HTMLElement;
      const desc = card.query(By.css('.capability-card-copy p'))?.nativeElement as HTMLElement;
      const img = card.query(By.css('img.capability-card-illustration'))?.nativeElement as HTMLImageElement;

      expect(eyebrow).toBeNull();
      expect(heading.textContent?.trim()).toBe(expectedCards[index].title);
      expect(desc.textContent?.trim()).toBe(expectedCards[index].description);
      expect(img).toBeTruthy();
      expect(img.getAttribute('aria-hidden')).toBe('true');
      expect(img.getAttribute('alt')).toBe('');
      expect(img.getAttribute('src')).toBe(expectedCards[index].imageSrc);
    });
  });

  it('should update translated text when switching language to English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const h2 = fixture.debugElement.query(By.css('h2#capabilities-heading')).nativeElement;
    expect(h2.textContent).toContain('Functional Depth From Planning');
    expect(h2.textContent).toContain('To Payment');

    const descriptions = fixture.debugElement.queryAll(
      By.css('article.capability-card .capability-card-copy p'),
    );
    expect(descriptions.length).toBe(12);
    expect(descriptions[0].nativeElement.textContent.trim()).toContain(
      'Material shortages from Manufacturing Orders are forwarded automatically',
    );
    expect(descriptions[11].nativeElement.textContent.trim()).toContain(
      'Late entries, approvals, outstanding items, delays, and open commitments',
    );
  });

  it('should style capability cards with the Figma conic-gradient and #fdfdfd base background', () => {
    const cards = fixture.debugElement.queryAll(By.css('article.capability-card'));
    expect(cards.length).toBe(12);

    const injectedStyles = Array.from(document.head.querySelectorAll('style'))
      .map((styleEl) => styleEl.textContent ?? '')
      .join('\n');

    expect(injectedStyles).toContain('background-color: #fdfdfd');
    expect(injectedStyles).toContain('conic-gradient');
    expect(injectedStyles).toContain('from -2.93deg at 87.54% 30.63%');
    expect(injectedStyles).toContain('rgba(205, 223, 251, 0.9)');
  });
});
