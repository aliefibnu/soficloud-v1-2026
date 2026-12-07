import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { InventorySubpage4Subfooter } from './subfooter';

const ID_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    SUBPAGE_4_SUBFOOTER: {
      TITLE: 'Lihat stock yang dimiliki, tersedia, dialokasikan,\ndan lokasi fisiknya dalam satu sistem.',
      DESCRIPTION:
        'Diskusikan multi-warehouse, storage location, barcode operation, allocation, transfer, stock count,\nreplenishment, dan movement tracking bersama tim SOFICloud.',
    },
  },
};

const EN_TRANSLATIONS = {
  INVENTORY_MANAGEMENT_4: {
    SUBPAGE_4_SUBFOOTER: {
      TITLE: 'See stock on hand, available, allocated,\nand its physical location in one system.',
      DESCRIPTION:
        'Discuss multi-warehouse, storage locations, barcode operations, allocation, transfers, stock counts,\nreplenishment, and movement tracking with the SOFICloud team.',
    },
  },
};

describe('InventorySubpage4Subfooter', () => {
  let fixture: ComponentFixture<InventorySubpage4Subfooter>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySubpage4Subfooter],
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

    fixture = TestBed.createComponent(InventorySubpage4Subfooter);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('renders the reference heading and subtitle', () => {
    const heading = fixture.debugElement.query(By.css('h2#subfooter-heading'));
    const subtitle = fixture.debugElement.query(By.css('p'));

    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Lihat stock yang dimiliki, tersedia, dialokasikan, dan lokasi fisiknya dalam satu sistem.',
    );
    expect(subtitle.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Diskusikan multi-warehouse, storage location, barcode operation, allocation, transfer, stock count, replenishment, dan movement tracking bersama tim SOFICloud.',
    );
  });

  it('marks the top divider as decorative', () => {
    const divider = fixture.debugElement.query(By.css('[data-testid="subfooter-divider"]'));

    expect(divider.nativeElement.getAttribute('aria-hidden')).toBe('true');
    expect(divider.nativeElement.classList.contains('bg-[#365AD2]')).toBe(true);
  });

  it('renders the localized English heading and subtitle', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const heading = fixture.debugElement.query(By.css('h2#subfooter-heading'));
    const subtitle = fixture.debugElement.query(By.css('p'));

    expect(heading.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'See stock on hand, available, allocated, and its physical location in one system.',
    );
    expect(subtitle.nativeElement.textContent.replace(/\s+/g, ' ').trim()).toContain(
      'Discuss multi-warehouse, storage locations, barcode operations',
    );
  });
});
