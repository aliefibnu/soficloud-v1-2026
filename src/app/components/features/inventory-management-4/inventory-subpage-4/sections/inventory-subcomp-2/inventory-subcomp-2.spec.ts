import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventorySubcomp2 } from './inventory-subcomp-2';

const ID_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    INVENTORY_SUBCOMP_2: {
      TITLE: 'Ketahui dengan pasti posisi setiap item',
      SUBTITLE:
        'Struktur lokasi bertingkat membantu tim warehouse memahami posisi barang, quantity, availability, dan storage reference yang tepat.',
      HEALTH_EYEBROW: 'KESEHATAN PERSEDIAAN',
      PERIOD: 'September 2026',
      ACCURACY: '98,6% AKURASI',
      TABLE_CAPTION: 'Ringkasan kesehatan persediaan untuk September 2026',
      TABLE_COLUMNS: { METRIC: 'Metrik', VALUE: 'Nilai' },
      METRICS: {
        ITEM: { LABEL: 'Barang', VALUE: 'Rp100 Jt' },
        ON_HAND: { LABEL: 'Stok Fisik', VALUE: 'Rp96 Jt' },
        ALLOCATED: { LABEL: 'Dialokasikan', VALUE: '100%' },
        AVAILABLE: { LABEL: 'Tersedia', VALUE: 'Rp100 Jt' },
        LAST_MOVEMENT: { LABEL: 'Pergerakan Terakhir', VALUE: 'Rp96 Jt' },
        REFERENCE: { LABEL: 'Referensi', VALUE: '100%' },
      },
      LOCATION_PATH_ARIA_LABEL:
        'Hierarki lokasi barang: Batam Main, Zona A, Rak R03, Level 02, Kolom 04, Rak S02',
      LOCATIONS: {
        BATAM_MAIN: 'Batam Main',
        ZONE_A: 'Zona A',
        RACK_R03: 'Rak R03',
        LEVEL_02: 'Level 02',
        COLUMN_04: 'Kolom 04',
        SHELF_S02: 'Rak S02',
      },
    },
  },
};

const EN_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    INVENTORY_SUBCOMP_2: {
      ...ID_TRANSLATIONS.INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2,
      TITLE: 'Know exactly where every item is',
      SUBTITLE:
        'A tiered location structure helps warehouse teams understand item positions, quantity, availability, and the correct storage reference.',
      HEALTH_EYEBROW: 'INVENTORY HEALTH',
      ACCURACY: '98.6% ACCURACY',
      TABLE_CAPTION: 'Inventory health summary for September 2026',
      TABLE_COLUMNS: { METRIC: 'Metric', VALUE: 'Value' },
      METRICS: {
        ITEM: { LABEL: 'Item', VALUE: 'Rp100 Jt' },
        ON_HAND: { LABEL: 'On Hand', VALUE: 'Rp96 Jt' },
        ALLOCATED: { LABEL: 'Allocated', VALUE: '100%' },
        AVAILABLE: { LABEL: 'Available', VALUE: 'Rp100 Jt' },
        LAST_MOVEMENT: { LABEL: 'Last Movement', VALUE: 'Rp96 Jt' },
        REFERENCE: { LABEL: 'Reference', VALUE: '100%' },
      },
      LOCATION_PATH_ARIA_LABEL:
        'Item location path: Batam Main, Zone A, Rack R03, Level 02, Column 04, Shelf S02',
      LOCATIONS: {
        BATAM_MAIN: 'Batam Main',
        ZONE_A: 'Zone A',
        RACK_R03: 'Rack R03',
        LEVEL_02: 'Level 02',
        COLUMN_04: 'Column 04',
        SHELF_S02: 'Shelf S02',
      },
    },
  },
};

describe('InventorySubcomp2', () => {
  let component: InventorySubcomp2;
  let fixture: ComponentFixture<InventorySubcomp2>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySubcomp2],
      providers: [provideTranslateService({ fallbackLang: 'id', lang: 'id' })],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', ID_TRANSLATIONS);
    translateService.setTranslation('en', EN_TRANSLATIONS);
    translateService.use('id');

    fixture = TestBed.createComponent(InventorySubcomp2);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the inventory health data and location path from the reference', () => {
    const section = fixture.debugElement.query(By.css('section#inventory-location-health'));
    expect(section.nativeElement.getAttribute('aria-labelledby')).toBe(
      'inventory-subcomp-2-heading',
    );
    expect(
      fixture.debugElement.query(By.css('#inventory-subcomp-2-heading')).nativeElement.textContent,
    ).toContain('Ketahui dengan pasti posisi setiap item');
    expect(fixture.nativeElement.textContent).toContain('98,6% AKURASI');
    expect(fixture.nativeElement.textContent).toContain('September 2026');

    const rows = Array.from(
      fixture.nativeElement.querySelectorAll('.inventory-health-row'),
    ) as HTMLTableRowElement[];
    expect(rows).toHaveLength(6);
    expect(
      rows.map((row) =>
        [row.querySelector('th')?.textContent, row.querySelector('td')?.textContent]
          .map((text) => text?.replace(/\s+/g, ' ').trim())
          .join(' | '),
      ),
    ).toEqual([
      'Barang | Rp100 Jt',
      'Stok Fisik | Rp96 Jt',
      'Dialokasikan | 100%',
      'Tersedia | Rp100 Jt',
      'Pergerakan Terakhir | Rp96 Jt',
      'Referensi | 100%',
    ]);

    const locationList = fixture.debugElement.query(By.css('.inventory-location-list'));
    expect(locationList.nativeElement.getAttribute('aria-label')).toContain('Batam Main');
    expect(component.locationNodes.map((node) => node.id)).toEqual([
      'batam-main',
      'zone-a',
      'rack-r03',
      'level-02',
      'column-04',
      'shelf-s02',
    ]);
    const connectors = Array.from(
      fixture.nativeElement.querySelectorAll('.inventory-location-connector[aria-hidden="true"]'),
    ) as HTMLElement[];
    expect(connectors).toHaveLength(5);
    expect(
      connectors.map((connector) =>
        connector.classList.contains('connector-right')
          ? 'right'
          : connector.classList.contains('connector-down')
            ? 'down'
            : 'left',
      ),
    ).toEqual(['right', 'right', 'down', 'left', 'left']);

    const connectorArrows = Array.from(
      fixture.nativeElement.querySelectorAll('.inventory-location-connector img'),
    ) as HTMLImageElement[];
    expect(connectorArrows).toHaveLength(5);
    for (const arrow of connectorArrows) {
      expect(arrow.getAttribute('src')).toBe('/images/landing/features/1/arrow.svg');
      expect(arrow.getAttribute('alt')).toBe('');
    }
    expect(fixture.nativeElement.textContent).toContain('Rak S02');
  });

  it('should localize the title, table labels, and location path in English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      fixture.debugElement.query(By.css('#inventory-subcomp-2-heading')).nativeElement.textContent,
    ).toContain('Know exactly where every item is');
    expect(fixture.nativeElement.textContent).toContain('INVENTORY HEALTH');
    expect(fixture.nativeElement.textContent).toContain('Last Movement');
    expect(fixture.nativeElement.textContent).toContain('Shelf S02');
  });
});
