import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventoryManagement4FourMainStrengths } from './four-main-strengths';

describe('InventoryManagement4FourMainStrengths', () => {
  let fixture: ComponentFixture<InventoryManagement4FourMainStrengths>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryManagement4FourMainStrengths],
      providers: [provideTranslateService({ fallbackLang: 'en', lang: 'en' })],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('en', {
      INVENTORY_MANAGEMENT_4: {
        FOUR_MAIN_STRENGTHS: {
          TITLE: 'Four core strengths for controlling stock and warehouse operations',
          SUBTITLE: 'Each capability shows stock position and physical location.',
          STOCK: {
            RIBBON_TITLE: 'REAL-TIME INVENTORY VISIBILITY & CONTROL',
            RIBBON_TAG: 'SEE',
            HEADING: 'See actual stock before making operational decisions',
            DESCRIPTION: 'Read stock position by warehouse and location.',
            BOARD_EYEBROW: 'STOCK POSITION',
            BOARD_ITEM: 'AC Compressor AWS',
            METRICS: {
              ON_HAND: 'On Hand',
              ON_HAND_VALUE: '48 PCS',
              AVAILABLE: 'Available',
              AVAILABLE_VALUE: '36 PCS',
              ALLOCATED: 'Allocated',
              ALLOCATED_VALUE: '12 PCS',
              INCOMING: 'Incoming',
              INCOMING_VALUE: '28 PCS',
            },
          },
          LOCATION: {
            RIBBON_TITLE: 'INTELLIGENT WAREHOUSE LOCATION MANAGEMENT',
            RIBBON_TAG: 'LOCATED',
            HEADING: "Know an item's physical position down to its storage location",
            DESCRIPTION: 'Warehouse structure supports put-away, transfer, and picking.',
            FLOW_LABEL: 'Warehouse location hierarchy',
            STEPS: {
              WAREHOUSE: 'Warehouse',
              WAREHOUSE_VALUE: 'Batam Main',
              RACK: 'Rack',
              RACK_VALUE: 'R03',
              LEVEL: 'Level',
              LEVEL_VALUE: 'L02',
              COLUMN: 'Column',
              COLUMN_VALUE: 'C04',
              SHELF_BIN: 'Shelf / Bin',
              SHELF_BIN_VALUE: 'S02',
            },
          },
          MOVEMENT: {
            RIBBON_TITLE: 'TRACEABLE RECEIVING, PICKING & DELIVERY',
            RIBBON_TAG: 'MOVE',
            HEADING: 'Receiving, put-away, picking, and shipment move through one connected flow',
            DESCRIPTION: 'Barcodes and storage locations help keep stock accurate.',
            FLOW_LABEL: 'Warehouse goods movement flow',
            STAGES: {
              RECEIVING: 'Receiving',
              RECEIVING_DETAIL: 'Inbound',
              SCAN: 'Scan',
              SCAN_DETAIL: 'Identify',
              PUT_AWAY: 'Put-away',
              PUT_AWAY_DETAIL: 'Store',
              PICKING: 'Picking',
              PICKING_DETAIL: 'Prepare',
              SHIPMENT: 'Shipment',
              SHIPMENT_DETAIL: 'Outbound',
            },
          },
          HEALTH: {
            RIBBON_TITLE: 'TRACEABLE RECEIVING, PICKING & DELIVERY',
            RIBBON_TAG: 'MOVE',
            HEADING: 'Receiving, put-away, picking, and shipment move through one connected flow',
            DESCRIPTION: 'Barcodes and storage locations help keep stock accurate.',
            BOARD_EYEBROW: 'INVENTORY HEALTH',
            PERIOD: 'September 2026',
            ACCURACY: '98.6% ACCURACY',
            METRICS: {
              BELOW_MINIMUM: 'Below minimum stock',
              BELOW_MINIMUM_VALUE: 'Rp100 Jt',
              SLOW_MOVING: 'Slow-moving item',
              SLOW_MOVING_VALUE: 'Rp96 Jt',
              OPEN_ADJUSTMENT: 'Open adjustment',
              OPEN_ADJUSTMENT_VALUE: '100%',
            },
          },
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(InventoryManagement4FourMainStrengths);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('renders the section heading and the two reference cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('section#four-main-strengths')?.getAttribute('aria-labelledby'),
    ).toBe('four-main-strengths-heading');
    expect(compiled.querySelector('h2')?.textContent).toContain('Four core strengths');
    expect(compiled.querySelectorAll('article')).toHaveLength(4);
    expect(compiled.textContent).toContain('REAL-TIME INVENTORY VISIBILITY & CONTROL');
    expect(compiled.textContent).toContain('INTELLIGENT WAREHOUSE LOCATION MANAGEMENT');
  });

  it('renders all stock metrics and five warehouse location steps', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.stock-metric')).toHaveLength(4);
    expect(compiled.textContent).toContain('48 PCS');
    expect(compiled.textContent).toContain('36 PCS');
    expect(compiled.textContent).toContain('12 PCS');
    expect(compiled.textContent).toContain('28 PCS');

    const steps = compiled.querySelectorAll('.strength-card:nth-of-type(2) .location-step');
    expect(steps).toHaveLength(5);
    expect(steps[0].textContent).toContain('Batam Main');
    expect(steps[4].textContent).toContain('S02');
  });

  it('renders the goods movement flow and inventory health summary', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.location-step')).toHaveLength(10);
    expect(compiled.textContent).toContain('Receiving');
    expect(compiled.textContent).toContain('Shipment');
    expect(compiled.textContent).toContain('September 2026');
    expect(compiled.textContent).toContain('98.6% ACCURACY');
    expect(compiled.querySelectorAll('.health-row')).toHaveLength(3);
    expect(compiled.querySelectorAll('progress')).toHaveLength(3);
    expect(compiled.textContent).toContain('Rp100 Jt');
    expect(compiled.textContent).toContain('Rp96 Jt');
  });
});
