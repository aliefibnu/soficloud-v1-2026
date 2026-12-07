import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ManufactureSubcomp1 } from './manufacture-subcomp-1';

const ID_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    MANUFACTURE_SUBCOMP_1: {
      TITLE: 'Setiap Fungsi Punya Kendali\nSeluruh Tim Punya Acuan',
      SUBTITLE:
        'Dari fondasi data produksi hingga evaluasi biaya, pilih area yang ingin Anda pelajari',
      TABS_ARIA_LABEL: 'Area kontrol manufaktur',
      PLACEHOLDER_NOTE: 'Konten detail untuk area ini sedang disiapkan.',
      TABS: {
        MASTER_DATA: {
          TITLE: 'MASTER DATA PRODUCTION',
          SUBTITLE: 'Bangun fondasi produksi yang konsisten',
        },
        PLANNING_SCHEDULING: {
          TITLE: 'PRODUCTION PLANNING & SCHEDULING',
          SUBTITLE: 'Ubah demand menjadi rencana produksi',
        },
        MATERIAL_PLANNING: {
          TITLE: 'MATERIAL PLANNING & READINESS',
          SUBTITLE: 'Ketahui yang siap. Tindak lanjuti yang kurang',
        },
        EXECUTION_WIP: {
          TITLE: 'MANUFACTURING EXECUTION & WIP',
          SUBTITLE: 'Pantau yang benar-benar terjadi di shop floor',
        },
        QUALITY_TRACEABILITY: {
          TITLE: 'QUALITY & TRACEABILITY',
          SUBTITLE: 'Kendalikan hasil baik, loss, dan jejak produk',
        },
        COSTING_VARIANCE: {
          TITLE: 'PRODUCTION COSTING & VARIANCE',
          SUBTITLE: 'Telusuri biaya sampai dampaknya pada laba',
        },
      },
      MASTER_DATA_PANEL: {
        HEADING: 'Bangun Fondasi Produksi Yang Konsisten',
        DESCRIPTION:
          'BOM dan routing menjadi acuan bersama untuk kebutuhan bahan, urutan pekerjaan, waktu, serta\nperhitungan biaya. Perubahan struktur produk dapat ditelusuri melalui versi dan masa berlaku.',
        BANNER_TITLE: 'Master Data Production',
        BOM_EYEBROW: 'CONTOH STRUKTUR PRODUK',
        FG_TITLE: 'Meja Kayu – FG',
        COMPONENTS: {
          WOOD_BOARD: { TITLE: 'Papan Kayu', TYPE: 'Raw Material' },
          TABLE_LEGS: { TITLE: 'Kaki Meja', TYPE: 'Raw Material' },
          PAINT_PACKAGING: { TITLE: 'Cat & Kemasan', TYPE: 'Material Proses' },
        },
        ROUTING: {
          ASSEMBLY: 'Assembly',
          PAINTING: 'Painting',
          PACKAGING: 'Packaging',
        },
        FOOTNOTE: 'BOM + Routing + Work Centre + Waktu Standar menjadi dasar planning dan costing',
        HIGHLIGHTS: {
          STRUCTURE_PROCESS: {
            TITLE: 'Struktur & proses',
            DESCRIPTION:
              'Susun bahan baku (RM), barang dalam proses (WIP), barang setengah jadi (SFG), dan barang jadi (FG). Tetapkan routing, work centre, mesin, serta waktu standar.',
          },
          VERSION_UOM: {
            TITLE: 'Versi & satuan',
            DESCRIPTION:
              'Kelola versioning, effective date, dan konversi pcs, kg, meter, roll, pack, atau carton agar kebutuhan dan pemakaian memakai dasar yang sesuai.',
          },
          ALTERNATIVE_COST: {
            TITLE: 'Alternatif & biaya',
            DESCRIPTION:
              'Tentukan material substitusi serta parameter biaya dasar untuk mendukung planning dan standard cost.',
          },
        },
      },
      PLANNING_SCHEDULING_PANEL: {
        HEADING: 'Ubah Demand Menjadi Rencana Produksi',
        DESCRIPTION:
          'PPIC meninjau kebutuhan yang belum dijadwalkan, lalu menyusunnya menjadi pekerjaan per mesin dan\nshift. Kapasitas, kalender, dan due date membantu tim menentukan rencana yang dapat dijalankan.',
        BANNER_TITLE: 'Production Planning &\nScheduling',
        SCHEDULE_EYEBROW: 'ILLUSTRASI JADWAL / SHIFT 1',
        MACHINE_HEADER: 'Mesin / MO',
        DAYS: {
          MON: 'Sen',
          TUE: 'Sel',
          WED: 'Rab',
          THU: 'Kam',
          FRI: 'Jum',
        },
        ROWS: {
          M01: {
            LABEL: 'M01 – MO-01',
            STATUS: 'Produksi',
            SR_RANGE: 'Senin sampai Selasa',
          },
          M02: {
            LABEL: 'M02 – MO-02',
            STATUS: 'Produksi',
            SR_RANGE: 'Selasa sampai Rabu',
          },
          M03: {
            LABEL: 'M03 – MO-03',
            STATUS: 'Rencana',
            SR_RANGE: 'Kamis sampai Jumat',
          },
        },
        FOOTNOTE:
          'MO-01 dan MO-02: material siap. MO-03: incoming, menunggu penerimaan dan inspeksi sebelum release',
        HIGHLIGHTS: {
          DEMAND_WIZARD: {
            TITLE: 'Demand & wizard',
            DESCRIPTION:
              'SO Unplanned mengumpulkan kebutuhan yang belum masuk jadwal. Lanjutkan melalui Review Demand, Planning Setup, Daily Planning, lalu Confirm & Create MO.',
          },
          CAPACITY_SCHEDULE: {
            TITLE: 'Kapasitas & jadwal',
            DESCRIPTION:
              'Tentukan kalender, shift, jam kerja, mesin, dan planned quantity. Gantt beberapa MO membantu melihat beban serta potensi benturan kapasitas.',
          },
          RELEASE_MO: {
            TITLE: 'Release MO',
            DESCRIPTION:
              'Tinjau kesiapan material dan kapasitas sebelum merilis Manufacturing Order. Bedakan rencana yang masih draft dari pekerjaan yang siap dieksekusi.',
          },
        },
      },
      MATERIAL_PLANNING_PANEL: {
        HEADING: 'Ketahui yang siap. Tindak lanjuti yang kurang.',
        DESCRIPTION:
          'Kesiapan material dibaca terhadap kebutuhan produksi. Saldo gudang, alokasi untuk order lain, dan\nmaterial yang masih dalam perjalanan perlu dilihat bersama sebelum produksi dijalankan.',
        BANNER_TITLE: 'Material Planning &\nReadiness',
        METRICS_EYEBROW: 'CONTOH READINESS / SATU MATERIAL',
        METRICS: {
          REQUIRED: { LABEL: 'Required', VALUE: '100 kg' },
          ON_HAND: { LABEL: 'On hand', VALUE: '90 kg' },
          RESERVED: { LABEL: 'Reserved', VALUE: '30 kg' },
          AVAILABLE: { LABEL: 'Available', VALUE: '60 kg' },
          INCOMING: { LABEL: 'Incoming', VALUE: '25 kg' },
          CURRENT_SHORTAGE: { LABEL: 'Shortage saat ini', VALUE: '40 kg' },
        },
        FOOTNOTE:
          'Available = 90 – 30 = 60 kg. Setelah incoming 25 kg diterima dan siap digunakan, sisa kebutuhan 15 kg ditindaklanjuti ke procurement.',
        HIGHLIGHTS: {
          BOM_REQUIREMENT: {
            TITLE: 'Kebutuhan\nberdasarkan BOM',
            DESCRIPTION:
              'Hitung required quantity dan lakukan instant material availability check tanpa harus membuat Sales Order terlebih dahulu.',
          },
          CLEAR_AVAILABILITY: {
            TITLE: 'Ketersediaan\nyang jelas',
            DESCRIPTION:
              'Bedakan on hand, reserved, available, incoming, shortage, dan ready date. Material incoming belum merupakan stok yang siap dipakai.',
          },
          BOOKING_PROCUREMENT: {
            TITLE: 'Booking &\nprocurement',
            DESCRIPTION:
              'Reservasikan material per MO, tinjau substitusi yang sesuai, dan teruskan shortage ke Purchase Requisition serta Purchase Order.',
          },
        },
      },
      EXECUTION_WIP_PANEL: {
        HEADING: 'Pantau yang benar-benar terjadi di shop floor',
        DESCRIPTION:
          'Manufacturing Order membawa rencana kerja ke lantai produksi. Catatan per proses menghubungkan\npemakaian material, waktu, output, dan posisi pekerjaan hingga menjadi barang jadi.',
        BANNER_TITLE: 'Pantau yang benar-benar\nterjadi di shop floor',
        PROGRESS_EYEBROW: 'ILLUSTRASI JADWAL / SHIFT 1',
        ROWS: {
          ASSEMBLY: { LABEL: 'Assembly' },
          PAINTING: { LABEL: 'Painting' },
          PACKAGING: { LABEL: 'Packaging' },
        },
        FOOTNOTE:
          'Bandingkan planned dengan actual dan tinjau status MO. Production complete dipisahkan dari delivery dan billing agar setiap status terbaca jelas.',
        HIGHLIGHTS: {
          MATERIAL_ACTUAL: {
            TITLE: 'Material aktual',
            DESCRIPTION:
              'Catat material issue dan return sesuai realisasi. Pemakaian dapat ditelusuri ke kebutuhan produksi serta transaksi persediaan.',
          },
          ROUTING_WIP: {
            TITLE: 'Routing & WIP',
            DESCRIPTION:
              'Ikuti aktivitas per work centre, mesin, dan shift. Pantau perpindahan WIP antarproses, actual output, serta actual time.',
          },
          PROGRESS_COMPLETION: {
            TITLE: 'Progress &\ncompletion',
            DESCRIPTION:
              'Bandingkan planned dengan actual dan tinjau status MO. Production complete dipisahkan dari delivery dan billing agar setiap status terbaca jelas.',
          },
        },
      },
      QUALITY_TRACEABILITY_PANEL: {
        HEADING: 'Kendalikan Hasil Baik, Loss, Dan Jejak Produk',
        DESCRIPTION:
          'Kualitas menjadi bagian dari catatan produksi. Hasil pemeriksaan dan riwayat lot membantu tim\nmenelusuri material yang digunakan, proses yang dilalui, serta hasil akhirnya',
        BANNER_TITLE: 'Quality &\nTraceability',
        METRICS_EYEBROW: 'CONTOH HASIL PEMERIKSAAN / 100 UNIT',
        METRICS: {
          GOOD_OUTPUT: { LABEL: 'Good output', VALUE: '94' },
          NG: { LABEL: 'NG', VALUE: '6' },
          NG_REWORK: { LABEL: 'NG → Rework', VALUE: '4' },
          NG_SCRAP: { LABEL: 'NG → Scrap', VALUE: '2' },
        },
        STAGES: {
          ASSEMBLY: 'Assembly',
          PAINTING: 'Painting',
          PACKAGING: 'Packaging',
        },
        FOOTNOTE:
          'MO-01 dan MO-02: material siap. MO-03: incoming, menunggu penerimaan dan inspeksi sebelum release',
        HIGHLIGHTS: {
          OUTPUT_LOSS: {
            TITLE: 'Output & loss',
            DESCRIPTION:
              'Pantau good output, NG, rework, scrap, dan production loss. Tinjau hasil per mesin, shift, atau Manufacturing Order.',
          },
          QUALITY_CHECKPOINT: {
            TITLE: 'Quality checkpoint',
            DESCRIPTION:
              'Catat pemeriksaan pada tahap yang relevan sehingga hasil baik dan pekerjaan yang perlu ditindaklanjuti dapat dibedakan.',
          },
          LOT_BATCH: {
            TITLE: 'Lot & batch',
            DESCRIPTION:
              'Telusuri hubungan lot bahan baku, WIP, dan finished goods. Riwayat ini membantu penelusuran ketika ditemukan masalah kualitas.',
          },
        },
      },
      COSTING_VARIANCE_PANEL: {
        HEADING: 'Telusuri biaya sampai dampaknya pada laba',
        DESCRIPTION:
          'Biaya produksi bergerak dari standard menuju realisasi. Material, tenaga kerja langsung, dan overhead\ndiakumulasikan mengikuti routing hingga membentuk nilai WIP serta barang jadi.',
        BANNER_TITLE: 'Production Costing &\nVariance',
        TABLE_EYEBROW: 'CONTOH COSTING / SATU UNIT',
        COLUMNS: {
          COMPONENT: 'Komponen',
          STANDARD: 'Standard',
          ACTUAL: 'Actual',
        },
        ROWS: {
          MATERIAL: { LABEL: 'Material', STANDARD: '1.364.000', ACTUAL: '1.445.840' },
          LABOUR: { LABEL: 'Labour', STANDARD: '66.250', ACTUAL: '72.875' },
          OVERHEAD: { LABEL: 'Overhead', STANDARD: '45.500', ACTUAL: '50.050' },
          TOTAL: { LABEL: 'Total (Rp)', STANDARD: '1.475.750', ACTUAL: '1.568.765' },
        },
        SUMMARY: {
          VARIANCE: { LABEL: 'Unfavourable variance', VALUE: 'Rp93.015' },
          GROSS_PROFIT: { LABEL: 'Laba kotor aktual', VALUE: 'Rp792.435' },
        },
        FOOTNOTE:
          'Bandingkan planned dengan actual dan tinjau status MO. Production complete dipisahkan dari delivery dan billing agar setiap status terbaca jelas.',
        HIGHLIGHTS: {
          STANDARD_ROLLUP: {
            TITLE: 'Standard & cost\nroll-up',
            DESCRIPTION:
              'Tetapkan standard raw material, direct labour, dan factory overhead. Biaya tahap berjalan ditambahkan ke nilai proses sebelumnya tanpa menghitung ulang nilai kumulatif.',
          },
          ACTUAL_JOURNAL: {
            TITLE: 'Actual & jurnal',
            DESCRIPTION:
              'Actual material mengikuti transaksi inventory; labour dan overhead berasal dari transaksi atau alokasi biaya. Transaksi produksi terkait membentuk jurnal accounting.',
          },
          VARIANCE_PROFITABILITY: {
            TITLE: 'Variance &\nprofitabilitas',
            DESCRIPTION:
              'Bandingkan standard dengan actual pada basis output yang sama. Rekonsiliasi periode menjelaskan variance serta dampaknya pada HPP dan laba produk.',
          },
        },
      },
    },
  },
};

const EN_TRANSLATIONS = {
  MANUFACTURING_CONTROL_5: {
    MANUFACTURE_SUBCOMP_1: {
      TITLE: 'Every Function Has Control\nEvery Team Shares One Reference',
      SUBTITLE:
        'From production master data to cost evaluation, choose the area you want to explore',
      TABS_ARIA_LABEL: 'Manufacturing control areas',
      PLACEHOLDER_NOTE: 'Detailed content for this area is coming soon.',
      TABS: {
        MASTER_DATA: {
          TITLE: 'MASTER DATA PRODUCTION',
          SUBTITLE: 'Build a consistent production foundation',
        },
        PLANNING_SCHEDULING: {
          TITLE: 'PRODUCTION PLANNING & SCHEDULING',
          SUBTITLE: 'Turn demand into actionable production plans',
        },
        MATERIAL_PLANNING: {
          TITLE: 'MATERIAL PLANNING & READINESS',
          SUBTITLE: 'Know what is ready and act on shortages',
        },
        EXECUTION_WIP: {
          TITLE: 'MANUFACTURING EXECUTION & WIP',
          SUBTITLE: 'Track what truly happens on the shop floor',
        },
        QUALITY_TRACEABILITY: {
          TITLE: 'QUALITY & TRACEABILITY',
          SUBTITLE: 'Control good output, loss, and product lineage',
        },
        COSTING_VARIANCE: {
          TITLE: 'PRODUCTION COSTING & VARIANCE',
          SUBTITLE: 'Trace costs through to profit impact',
        },
      },
      MASTER_DATA_PANEL: {
        HEADING: 'Build a Consistent Production Foundation',
        DESCRIPTION:
          'BOM and routing serve as a shared reference for material needs, work sequences, standard times, and\ncosting. Product structure changes remain traceable through versions and effective dates.',
        BANNER_TITLE: 'Master Data Production',
        BOM_EYEBROW: 'PRODUCT STRUCTURE EXAMPLE',
        FG_TITLE: 'Wooden Table – FG',
        COMPONENTS: {
          WOOD_BOARD: { TITLE: 'Wood Plank', TYPE: 'Raw Material' },
          TABLE_LEGS: { TITLE: 'Table Legs', TYPE: 'Raw Material' },
          PAINT_PACKAGING: { TITLE: 'Paint & Packaging', TYPE: 'Process Material' },
        },
        ROUTING: {
          ASSEMBLY: 'Assembly',
          PAINTING: 'Painting',
          PACKAGING: 'Packaging',
        },
        FOOTNOTE: 'BOM + Routing + Work Centre + Standard Time form the basis for planning and costing',
        HIGHLIGHTS: {
          STRUCTURE_PROCESS: {
            TITLE: 'Structure & process',
            DESCRIPTION:
              'Organize raw materials (RM), work-in-process (WIP), semi-finished goods (SFG), and finished goods (FG). Define routing, work centres, machines, and standard times.',
          },
          VERSION_UOM: {
            TITLE: 'Versions & units',
            DESCRIPTION:
              'Manage versioning, effective dates, and pcs, kg, meter, roll, pack, or carton conversions so requirements and usage follow the right basis.',
          },
          ALTERNATIVE_COST: {
            TITLE: 'Substitutes & costing',
            DESCRIPTION:
              'Define substitute materials and base cost parameters to support production planning and standard costing.',
          },
        },
      },
      PLANNING_SCHEDULING_PANEL: {
        HEADING: 'Turn Demand Into Actionable Production Plans',
        DESCRIPTION:
          'PPIC reviews unscheduled demand and organizes it into jobs per machine and\nshift. Capacity, calendars, and due dates help teams commit to executable plans.',
        BANNER_TITLE: 'Production Planning &\nScheduling',
        SCHEDULE_EYEBROW: 'SCHEDULE ILLUSTRATION / SHIFT 1',
        MACHINE_HEADER: 'Machine / MO',
        DAYS: {
          MON: 'Mon',
          TUE: 'Tue',
          WED: 'Wed',
          THU: 'Thu',
          FRI: 'Fri',
        },
        ROWS: {
          M01: {
            LABEL: 'M01 – MO-01',
            STATUS: 'Production',
            SR_RANGE: 'Monday to Tuesday',
          },
          M02: {
            LABEL: 'M02 – MO-02',
            STATUS: 'Production',
            SR_RANGE: 'Tuesday to Wednesday',
          },
          M03: {
            LABEL: 'M03 – MO-03',
            STATUS: 'Planned',
            SR_RANGE: 'Thursday to Friday',
          },
        },
        FOOTNOTE:
          'MO-01 and MO-02: materials ready. MO-03: incoming, awaiting receipt and inspection before release',
        HIGHLIGHTS: {
          DEMAND_WIZARD: {
            TITLE: 'Demand & wizard',
            DESCRIPTION:
              'SO Unplanned gathers demand not yet scheduled. Proceed through Review Demand, Planning Setup, Daily Planning, then Confirm & Create MO.',
          },
          CAPACITY_SCHEDULE: {
            TITLE: 'Capacity & schedule',
            DESCRIPTION:
              'Set calendars, shifts, working hours, machines, and planned quantities. Multi-MO Gantt views highlight load and potential capacity clashes.',
          },
          RELEASE_MO: {
            TITLE: 'Release MO',
            DESCRIPTION:
              'Review material readiness and capacity before releasing Manufacturing Orders. Distinguish draft plans from jobs ready for shop-floor execution.',
          },
        },
      },
      MATERIAL_PLANNING_PANEL: {
        HEADING: 'Know What Is Ready. Act on Shortages.',
        DESCRIPTION:
          'Material readiness is evaluated against production needs. Warehouse balance, allocations for other orders, and\nincoming materials must be reviewed together before production begins.',
        BANNER_TITLE: 'Material Planning &\nReadiness',
        METRICS_EYEBROW: 'READINESS EXAMPLE / ONE MATERIAL',
        METRICS: {
          REQUIRED: { LABEL: 'Required', VALUE: '100 kg' },
          ON_HAND: { LABEL: 'On hand', VALUE: '90 kg' },
          RESERVED: { LABEL: 'Reserved', VALUE: '30 kg' },
          AVAILABLE: { LABEL: 'Available', VALUE: '60 kg' },
          INCOMING: { LABEL: 'Incoming', VALUE: '25 kg' },
          CURRENT_SHORTAGE: { LABEL: 'Current shortage', VALUE: '40 kg' },
        },
        FOOTNOTE:
          'Available = 90 – 30 = 60 kg. Once the incoming 25 kg is received and ready for use, the remaining 15 kg requirement is routed to procurement.',
        HIGHLIGHTS: {
          BOM_REQUIREMENT: {
            TITLE: 'BOM-based\nrequirements',
            DESCRIPTION:
              'Calculate required quantities and run an instant material availability check without having to create a Sales Order first.',
          },
          CLEAR_AVAILABILITY: {
            TITLE: 'Clear\navailability',
            DESCRIPTION:
              'Distinguish on hand, reserved, available, incoming, shortage, and ready date. Incoming material is not yet stock ready for use.',
          },
          BOOKING_PROCUREMENT: {
            TITLE: 'Booking &\nprocurement',
            DESCRIPTION:
              'Reserve materials per MO, review suitable substitutes, and forward shortages to Purchase Requisitions and Purchase Orders.',
          },
        },
      },
      EXECUTION_WIP_PANEL: {
        HEADING: 'Track What Truly Happens on the Shop Floor',
        DESCRIPTION:
          'Manufacturing Orders bring work plans onto the production floor. Per-process records connect\nmaterial usage, time, output, and job position through to finished goods.',
        BANNER_TITLE: 'Track What Truly Happens\non the Shop Floor',
        PROGRESS_EYEBROW: 'SCHEDULE ILLUSTRATION / SHIFT 1',
        ROWS: {
          ASSEMBLY: { LABEL: 'Assembly' },
          PAINTING: { LABEL: 'Painting' },
          PACKAGING: { LABEL: 'Packaging' },
        },
        FOOTNOTE:
          'Compare planned against actual and review MO status. Production complete is separated from delivery and billing so every status remains clear.',
        HIGHLIGHTS: {
          MATERIAL_ACTUAL: {
            TITLE: 'Actual material',
            DESCRIPTION:
              'Record material issues and returns as realized. Usage remains traceable back to production requirements and inventory transactions.',
          },
          ROUTING_WIP: {
            TITLE: 'Routing & WIP',
            DESCRIPTION:
              'Follow activities by work centre, machine, and shift. Monitor WIP movement between processes, actual output, and actual time.',
          },
          PROGRESS_COMPLETION: {
            TITLE: 'Progress &\ncompletion',
            DESCRIPTION:
              'Compare planned against actual and review MO status. Production complete is separated from delivery and billing so every status remains clear.',
          },
        },
      },
      QUALITY_TRACEABILITY_PANEL: {
        HEADING: 'Control Good Output, Loss, and Product Lineage',
        DESCRIPTION:
          'Quality becomes part of every production record. Inspection results and lot history help teams\ntrace the materials used, the processes passed through, and the final output.',
        BANNER_TITLE: 'Quality &\nTraceability',
        METRICS_EYEBROW: 'INSPECTION EXAMPLE / 100 UNITS',
        METRICS: {
          GOOD_OUTPUT: { LABEL: 'Good output', VALUE: '94' },
          NG: { LABEL: 'NG', VALUE: '6' },
          NG_REWORK: { LABEL: 'NG → Rework', VALUE: '4' },
          NG_SCRAP: { LABEL: 'NG → Scrap', VALUE: '2' },
        },
        STAGES: {
          ASSEMBLY: 'Assembly',
          PAINTING: 'Painting',
          PACKAGING: 'Packaging',
        },
        FOOTNOTE:
          'MO-01 and MO-02: materials ready. MO-03: incoming, awaiting receipt and inspection before release',
        HIGHLIGHTS: {
          OUTPUT_LOSS: {
            TITLE: 'Output & loss',
            DESCRIPTION:
              'Monitor good output, NG, rework, scrap, and production loss. Review results per machine, shift, or Manufacturing Order.',
          },
          QUALITY_CHECKPOINT: {
            TITLE: 'Quality checkpoint',
            DESCRIPTION:
              'Record inspections at relevant process stages so conforming output and jobs needing follow-up are clearly separated.',
          },
          LOT_BATCH: {
            TITLE: 'Lot & batch',
            DESCRIPTION:
              'Trace relationships across raw material lots, WIP, and finished goods. This history supports root-cause tracking when quality issues arise.',
          },
        },
      },
      COSTING_VARIANCE_PANEL: {
        HEADING: 'Trace Costs Through to Profit Impact',
        DESCRIPTION:
          'Production costs move from standard to realized. Material, direct labour, and overhead\nare accumulated along the routing to form WIP and finished goods value.',
        BANNER_TITLE: 'Production Costing &\nVariance',
        TABLE_EYEBROW: 'COSTING EXAMPLE / ONE UNIT',
        COLUMNS: {
          COMPONENT: 'Component',
          STANDARD: 'Standard',
          ACTUAL: 'Actual',
        },
        ROWS: {
          MATERIAL: { LABEL: 'Material', STANDARD: '1.364.000', ACTUAL: '1.445.840' },
          LABOUR: { LABEL: 'Labour', STANDARD: '66.250', ACTUAL: '72.875' },
          OVERHEAD: { LABEL: 'Overhead', STANDARD: '45.500', ACTUAL: '50.050' },
          TOTAL: { LABEL: 'Total (Rp)', STANDARD: '1.475.750', ACTUAL: '1.568.765' },
        },
        SUMMARY: {
          VARIANCE: { LABEL: 'Unfavourable variance', VALUE: 'Rp93.015' },
          GROSS_PROFIT: { LABEL: 'Actual gross profit', VALUE: 'Rp792.435' },
        },
        FOOTNOTE:
          'Compare planned against actual and review MO status. Production complete is separated from delivery and billing so every status remains clear.',
        HIGHLIGHTS: {
          STANDARD_ROLLUP: {
            TITLE: 'Standard & cost\nroll-up',
            DESCRIPTION:
              'Define standard raw material, direct labour, and factory overhead. Current-stage costs add onto prior process value without recalculating cumulative totals.',
          },
          ACTUAL_JOURNAL: {
            TITLE: 'Actual & journal',
            DESCRIPTION:
              'Actual material follows inventory transactions; labour and overhead come from direct entries or cost allocations. Production events automatically generate accounting journals.',
          },
          VARIANCE_PROFITABILITY: {
            TITLE: 'Variance &\nprofitability',
            DESCRIPTION:
              'Compare standard against actual on the same output basis. Period reconciliation explains variances and their impact on COGS and product profit.',
          },
        },
      },
    },
  },
};

describe('ManufactureSubcomp1', () => {
  let fixture: ComponentFixture<ManufactureSubcomp1>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManufactureSubcomp1],
      providers: [provideTranslateService({ fallbackLang: 'id', lang: 'id' })],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('id', ID_TRANSLATIONS);
    translateService.setTranslation('en', EN_TRANSLATIONS);
    translateService.use('id');

    fixture = TestBed.createComponent(ManufactureSubcomp1);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the accessible header and all 6 vertical tab cards with tab 01 active by default', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('section#manufacture-subcomp-1');
    const heading = compiled.querySelector('h2#manufacture-subcomp-1-heading');
    const tablist = compiled.querySelector('[role="tablist"]');
    const tabs = Array.from(compiled.querySelectorAll<HTMLButtonElement>('button[role="tab"]'));

    expect(section?.classList.contains('manufacture-subcomp-1-section')).toBe(true);
    expect(section?.getAttribute('aria-labelledby')).toBe('manufacture-subcomp-1-heading');
    expect(heading?.textContent?.trim()).toBe(
      ID_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TITLE,
    );
    expect(tablist?.getAttribute('aria-orientation')).toBe('vertical');
    expect(tabs.length).toBe(6);
    expect(tabs.map((t) => t.querySelector('.manufacture-tab-badge')?.textContent?.trim())).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
    ]);
    for (const tab of tabs) {
      const badge = tab.querySelector('.manufacture-tab-badge');
      const title = tab.querySelector('.manufacture-tab-title');
      const subtitle = tab.querySelector('.manufacture-tab-subtitle');
      expect(badge?.classList.contains('font-dm-sans')).toBe(true);
      expect(badge?.classList.contains('font-semibold')).toBe(true);
      expect(badge?.classList.contains('text-[13px]')).toBe(true);
      expect(badge?.classList.contains('sm:text-[14px]')).toBe(true);
      expect(title?.classList.contains('font-dm-sans')).toBe(true);
      expect(title?.classList.contains('font-bold')).toBe(true);
      expect(subtitle?.classList.contains('font-dm-sans')).toBe(true);
      expect(subtitle?.classList.contains('font-normal')).toBe(true);
    }
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[0].hasAttribute('aria-controls')).toBe(false);
    expect(tabs.slice(1).every((t) => t.getAttribute('aria-selected') === 'false')).toBe(true);
    expect(tabs.slice(1).every((t) => t.getAttribute('tabindex') === '-1')).toBe(true);
  });

  it('should render panel 01 (Master Data Production) with BOM structure, Assembly routing, and 3 bottom cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const panel1 = compiled.querySelector('[data-tab-panel="master-data"]');
    const otherPanels = Array.from(compiled.querySelectorAll('[role="tabpanel"]')).slice(1);

    expect(panel1?.hasAttribute('hidden')).toBe(false);
    expect(panel1?.getAttribute('tabindex')).toBe('0');
    expect(otherPanels.every((p) => p.getAttribute('hidden') === 'until-found')).toBe(true);

    const panelCard = panel1?.firstElementChild as HTMLElement | null;
    const panelDesc = panel1?.querySelector('header p');
    const divider = panel1?.querySelector('[data-testid="master-data-divider"]');

    expect(panel1?.classList.contains('rounded-[12px]')).toBe(true);
    expect(panelCard?.classList.contains('rounded-[12px]')).toBe(true);
    expect(panelDesc?.classList.contains('max-w-[660px]')).toBe(true);
    expect(divider?.classList.contains('h-[2px]')).toBe(true);
    expect(divider?.classList.contains('bg-[#365AD2]')).toBe(true);
    expect(panel1?.textContent).toContain('Bangun Fondasi Produksi Yang Konsisten');
    expect(panel1?.textContent).toContain('Master Data Production');
    expect(panel1?.querySelector('[data-testid="master-data-banner-placeholder"]')).toBeTruthy();
    expect(divider).toBeTruthy();
    expect(panel1?.querySelector('[data-testid="master-data-fg-node"]')?.textContent?.trim()).toBe(
      'Meja Kayu – FG',
    );

    const bomCards = Array.from(panel1?.querySelectorAll('[data-bom-component]') ?? []);
    expect(bomCards.length).toBe(3);
    expect(bomCards.map((c) => c.querySelector('p')?.textContent?.trim())).toEqual([
      'Papan Kayu',
      'Kaki Meja',
      'Cat & Kemasan',
    ]);

    const routingSteps = Array.from(panel1?.querySelectorAll('[data-routing-step]') ?? []);
    expect(routingSteps.map((s) => s.textContent?.trim())).toEqual([
      'Assembly',
      'Painting',
      'Packaging',
    ]);

    const highlightCards = Array.from(panel1?.querySelectorAll('[data-highlight-card]') ?? []);
    expect(highlightCards.length).toBe(3);
    expect(highlightCards.map((c) => c.querySelector('h4')?.textContent?.trim())).toEqual([
      'Struktur & proses',
      'Versi & satuan',
      'Alternatif & biaya',
    ]);
  });

  it('should switch active tab and panel on click and keyboard navigation', async () => {
    const tabButtons = fixture.debugElement.queryAll(By.css('button[role="tab"]'));

    tabButtons[1].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.activeTabId()).toBe('planning-scheduling');
    expect(tabButtons[1].nativeElement.getAttribute('aria-selected')).toBe('true');
    expect(
      fixture.nativeElement.querySelector('[data-tab-panel="master-data"]')?.getAttribute('hidden'),
    ).toBe('until-found');
    expect(
      fixture.nativeElement
        .querySelector('[data-tab-panel="planning-scheduling"]')
        ?.hasAttribute('hidden'),
    ).toBe(false);

    tabButtons[1].triggerEventHandler(
      'keydown',
      new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true }),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTabId()).toBe('material-planning');

    tabButtons[2].triggerEventHandler(
      'keydown',
      new KeyboardEvent('keydown', { key: 'End', cancelable: true }),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTabId()).toBe('costing-variance');

    tabButtons[5].triggerEventHandler(
      'keydown',
      new KeyboardEvent('keydown', { key: 'Home', cancelable: true }),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTabId()).toBe('master-data');
  });

  it('should render panel 02 (Production Planning & Scheduling) with exact schedule geometry, accessibility semantics, and 3 justified bottom cards', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const regionBefore = compiled.querySelector('[data-testid="planning-schedule-region"]');
    expect(regionBefore?.hasAttribute('tabindex')).toBe(false);

    const tabButtons = fixture.debugElement.queryAll(By.css('button[role="tab"]'));
    tabButtons[1].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel2 = compiled.querySelector('[data-tab-panel="planning-scheduling"]');
    expect(panel2?.hasAttribute('hidden')).toBe(false);
    expect(panel2?.getAttribute('tabindex')).toBe('0');
    expect(panel2?.querySelector('header h3')?.textContent?.trim()).toBe(
      'Ubah Demand Menjadi Rencana Produksi',
    );
    expect(panel2?.querySelector('[data-testid="planning-scheduling-divider"]')).toBeTruthy();
    expect(
      panel2?.querySelector('[data-testid="planning-scheduling-banner-placeholder"]'),
    ).toBeTruthy();
    expect(panel2?.querySelector('article h4')?.textContent?.trim()).toBe(
      'Production Planning &\nScheduling',
    );
    expect(panel2?.querySelector('#planning-schedule-eyebrow')?.textContent?.trim()).toBe(
      'ILLUSTRASI JADWAL / SHIFT 1',
    );

    const scheduleRegion = panel2?.querySelector('[data-testid="planning-schedule-region"]');
    expect(scheduleRegion?.getAttribute('role')).toBe('region');
    expect(scheduleRegion?.getAttribute('aria-labelledby')).toBe('planning-schedule-eyebrow');
    expect(scheduleRegion?.getAttribute('tabindex')).toBe('0');

    const dayHeaders = Array.from(panel2?.querySelectorAll('[data-schedule-day]') ?? []);
    expect(dayHeaders.map((d) => d.textContent?.trim())).toEqual([
      'Sen',
      'Sel',
      'Rab',
      'Kam',
      'Jum',
    ]);

    const scheduleList = panel2?.querySelector('ul[role="list"].planning-schedule-rows');
    expect(scheduleList).toBeTruthy();

    const rows = Array.from(panel2?.querySelectorAll<HTMLLIElement>('[data-schedule-row]') ?? []);
    expect(rows.length).toBe(3);
    expect(rows.map((r) => r.querySelector('[data-schedule-label]')?.textContent?.trim())).toEqual([
      'M01 – MO-01',
      'M02 – MO-02',
      'M03 – MO-03',
    ]);

    const bars = rows.map((r) => r.querySelector<HTMLElement>('[data-schedule-bar]'));
    expect(bars.map((b) => b?.style.insetInlineStart)).toEqual(['5.4%', '27%', '65.2%']);
    expect(bars.map((b) => b?.style.inlineSize)).toEqual(['30.2%', '30.2%', '30.2%']);
    expect(bars.map((b) => b?.textContent?.replace(/\s+/g, ' ').trim())).toEqual([
      'Produksi , Senin sampai Selasa',
      'Produksi , Selasa sampai Rabu',
      'Rencana , Kamis sampai Jumat',
    ]);

    expect(
      panel2?.querySelector('[data-testid="planning-scheduling-footnote"]')?.textContent?.trim(),
    ).toBe(
      'MO-01 dan MO-02: material siap. MO-03: incoming, menunggu penerimaan dan inspeksi sebelum release',
    );

    const highlightCards = Array.from(
      panel2?.querySelectorAll('[data-planning-highlight-card]') ?? [],
    );
    expect(highlightCards.length).toBe(3);
    expect(highlightCards.map((c) => c.querySelector('h4')?.textContent?.trim())).toEqual([
      'Demand & wizard',
      'Kapasitas & jadwal',
      'Release MO',
    ]);
    for (const card of highlightCards) {
      expect(card.querySelector('p')?.classList.contains('text-justify')).toBe(true);
    }
  });

  it('should render panel 03 (Material Planning & Readiness) with 6 readiness metrics, formula footnote, and 3 subgrid highlight cards', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const tabButtons = fixture.debugElement.queryAll(By.css('button[role="tab"]'));

    tabButtons[2].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel3 = compiled.querySelector('[data-tab-panel="material-planning"]');
    expect(panel3?.hasAttribute('hidden')).toBe(false);
    expect(panel3?.getAttribute('tabindex')).toBe('0');
    expect(tabButtons[2].nativeElement.getAttribute('aria-selected')).toBe('true');

    const panel3Heading = panel3?.querySelector('header h3');
    expect(panel3Heading?.textContent?.trim()).toBe(
      'Ketahui yang siap. Tindak lanjuti yang kurang.',
    );
    expect(panel3Heading?.classList.contains('text-[22px]')).toBe(true);
    expect(panel3Heading?.classList.contains('sm:text-[26px]')).toBe(true);
    expect(panel3Heading?.classList.contains('lg:text-[29px]')).toBe(true);

    const panel3Divider = panel3?.querySelector('[data-testid="material-planning-divider"]');
    expect(panel3Divider).toBeTruthy();
    expect(panel3Divider?.classList.contains('h-[2px]')).toBe(true);
    expect(panel3Divider?.classList.contains('bg-[#365AD2]')).toBe(true);

    const centerCard = panel3?.querySelector('article');
    expect(centerCard?.classList.contains('max-w-[576px]')).toBe(false);

    const bannerPlaceholder = panel3?.querySelector(
      '[data-testid="material-planning-banner-placeholder"]',
    );
    expect(bannerPlaceholder).toBeTruthy();
    expect(bannerPlaceholder?.classList.contains('sm:w-[108px]')).toBe(true);
    expect(bannerPlaceholder?.classList.contains('sm:h-[95px]')).toBe(true);

    const bannerTitle = panel3?.querySelector('article h4');
    expect(bannerTitle?.textContent?.trim()).toBe('Material Planning &\nReadiness');
    expect(bannerTitle?.classList.contains('sm:text-[25px]')).toBe(true);
    expect(bannerTitle?.classList.contains('lg:text-[28px]')).toBe(true);
    expect(panel3?.querySelector('#material-readiness-eyebrow')?.textContent?.trim()).toBe(
      'CONTOH READINESS / SATU MATERIAL',
    );

    const metricList = panel3?.querySelector('dl[data-testid="material-readiness-grid"]');
    expect(metricList).toBeTruthy();
    const metricCards = Array.from(
      metricList?.querySelectorAll('[data-readiness-metric]') ?? [],
    );
    expect(metricCards.length).toBe(6);
    for (const card of metricCards) {
      expect(card.classList.contains('border-[1.5px]')).toBe(true);
      expect(card.classList.contains('border-[#4A7EE8]')).toBe(true);
      expect(card.querySelector('dd')?.classList.contains('font-dm-sans')).toBe(true);
    }
    expect(
      metricCards.map((card) => ({
        id: card.getAttribute('data-readiness-metric'),
        label: card.querySelector('dt')?.textContent?.trim(),
        value: card.querySelector('dd')?.textContent?.trim(),
      })),
    ).toEqual([
      { id: 'required', label: 'Required', value: '100 kg' },
      { id: 'on-hand', label: 'On hand', value: '90 kg' },
      { id: 'reserved', label: 'Reserved', value: '30 kg' },
      { id: 'available', label: 'Available', value: '60 kg' },
      { id: 'incoming', label: 'Incoming', value: '25 kg' },
      { id: 'current-shortage', label: 'Shortage saat ini', value: '40 kg' },
    ]);

    expect(
      panel3?.querySelector('[data-testid="material-planning-footnote"]')?.textContent?.trim(),
    ).toBe(
      'Available = 90 – 30 = 60 kg. Setelah incoming 25 kg diterima dan siap digunakan, sisa kebutuhan 15 kg ditindaklanjuti ke procurement.',
    );

    const highlightCards = Array.from(
      panel3?.querySelectorAll('[data-material-highlight-card]') ?? [],
    );
    expect(highlightCards.length).toBe(3);
    expect(highlightCards.map((c) => c.querySelector('h4')?.textContent?.trim())).toEqual([
      'Kebutuhan\nberdasarkan BOM',
      'Ketersediaan\nyang jelas',
      'Booking &\nprocurement',
    ]);
    for (const card of highlightCards) {
      const badge = card.querySelector('h4');
      expect(badge?.classList.contains('text-[12px]')).toBe(true);
      expect(badge?.classList.contains('sm:text-[12.5px]')).toBe(true);
      expect(badge?.classList.contains('leading-tight')).toBe(true);
      expect(card.querySelector('p')?.classList.contains('text-justify')).toBe(true);
    }

    tabButtons[0].nativeElement.click();
    fixture.detectChanges();
    expect(panel3?.getAttribute('hidden')).toBe('until-found');

    panel3?.dispatchEvent(new Event('beforematch'));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTabId()).toBe('material-planning');
    expect(panel3?.hasAttribute('hidden')).toBe(false);
  });

  it('should render panel 04 (Manufacturing Execution & WIP) with accessible native progress bars, footnote, and 3 subgrid highlight cards', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const tabButtons = fixture.debugElement.queryAll(By.css('button[role="tab"]'));

    tabButtons[3].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel4 = compiled.querySelector('[data-tab-panel="execution-wip"]');
    expect(panel4?.hasAttribute('hidden')).toBe(false);
    expect(panel4?.getAttribute('tabindex')).toBe('0');
    expect(tabButtons[3].nativeElement.getAttribute('aria-selected')).toBe('true');

    const panel4Heading = panel4?.querySelector('header h3');
    expect(panel4Heading?.textContent?.trim()).toBe('Pantau yang benar-benar terjadi di shop floor');
    expect(panel4Heading?.classList.contains('text-[22px]')).toBe(true);
    expect(panel4Heading?.classList.contains('sm:text-[26px]')).toBe(true);
    expect(panel4Heading?.classList.contains('lg:text-[29px]')).toBe(true);

    const panel4Divider = panel4?.querySelector('[data-testid="execution-wip-divider"]');
    expect(panel4Divider).toBeTruthy();
    expect(panel4Divider?.classList.contains('h-[2px]')).toBe(true);
    expect(panel4Divider?.classList.contains('bg-[#365AD2]')).toBe(true);

    const bannerPlaceholder = panel4?.querySelector(
      '[data-testid="execution-wip-banner-placeholder"]',
    );
    expect(bannerPlaceholder).toBeTruthy();
    expect(bannerPlaceholder?.classList.contains('sm:w-[108px]')).toBe(true);
    expect(bannerPlaceholder?.classList.contains('sm:h-[95px]')).toBe(true);

    const bannerTitle = panel4?.querySelector('article h4');
    expect(bannerTitle?.textContent?.trim()).toBe(
      'Pantau yang benar-benar\nterjadi di shop floor',
    );
    expect(bannerTitle?.classList.contains('sm:text-[25px]')).toBe(true);
    expect(bannerTitle?.classList.contains('lg:text-[28px]')).toBe(true);

    expect(panel4?.querySelector('#execution-wip-eyebrow')?.textContent?.trim()).toBe(
      'ILLUSTRASI JADWAL / SHIFT 1',
    );

    const progressList = panel4?.querySelector('ul[role="list"][data-testid="execution-wip-progress-list"]');
    expect(progressList).toBeTruthy();
    const rows = Array.from(progressList?.querySelectorAll('li[data-execution-row]') ?? []);
    expect(rows.length).toBe(3);
    expect(
      rows.map((row) => {
        const label = row.querySelector('[data-execution-label]');
        const bar = row.querySelector<HTMLProgressElement>('progress[data-execution-bar]');
        const value = row.querySelector('[data-execution-value]');
        return {
          id: row.getAttribute('data-execution-row'),
          label: label?.textContent?.trim(),
          labelId: label?.getAttribute('id'),
          ariaLabelledby: bar?.getAttribute('aria-labelledby'),
          max: bar?.max,
          value: bar?.value,
          displayValue: value?.textContent?.trim(),
          valueAriaHidden: value?.getAttribute('aria-hidden'),
          hasNonLastDivider: row.classList.contains('[&:not(:last-child)]:border-b'),
        };
      }),
    ).toEqual([
      {
        id: 'assembly',
        label: 'Assembly',
        labelId: 'execution-step-label-assembly',
        ariaLabelledby: 'execution-step-label-assembly',
        max: 100,
        value: 100,
        displayValue: '100',
        valueAriaHidden: 'true',
        hasNonLastDivider: true,
      },
      {
        id: 'painting',
        label: 'Painting',
        labelId: 'execution-step-label-painting',
        ariaLabelledby: 'execution-step-label-painting',
        max: 100,
        value: 80,
        displayValue: '80',
        valueAriaHidden: 'true',
        hasNonLastDivider: true,
      },
      {
        id: 'packaging',
        label: 'Packaging',
        labelId: 'execution-step-label-packaging',
        ariaLabelledby: 'execution-step-label-packaging',
        max: 100,
        value: 60,
        displayValue: '60',
        valueAriaHidden: 'true',
        hasNonLastDivider: true,
      },
    ]);

    expect(
      panel4?.querySelector('[data-testid="execution-wip-footnote"]')?.textContent?.trim(),
    ).toBe(
      'Bandingkan planned dengan actual dan tinjau status MO. Production complete dipisahkan dari delivery dan billing agar setiap status terbaca jelas.',
    );

    const highlightCards = Array.from(
      panel4?.querySelectorAll('[data-execution-highlight-card]') ?? [],
    );
    expect(highlightCards.length).toBe(3);
    expect(highlightCards.map((c) => c.querySelector('h4')?.textContent?.trim())).toEqual([
      'Material aktual',
      'Routing & WIP',
      'Progress &\ncompletion',
    ]);
    for (const card of highlightCards) {
      const badge = card.querySelector('h4');
      expect(badge?.classList.contains('text-[12px]')).toBe(true);
      expect(badge?.classList.contains('sm:text-[12.5px]')).toBe(true);
      expect(badge?.classList.contains('leading-tight')).toBe(true);
      expect(card.querySelector('p')?.classList.contains('text-justify')).toBe(true);
    }

    tabButtons[0].nativeElement.click();
    fixture.detectChanges();
    expect(panel4?.getAttribute('hidden')).toBe('until-found');

    panel4?.dispatchEvent(new Event('beforematch'));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTabId()).toBe('execution-wip');
    expect(panel4?.hasAttribute('hidden')).toBe(false);
  });

  it('should render panel 05 (Quality & Traceability) with 4 inspection metrics, 3 stage steps, footnote, and 3 subgrid highlight cards', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const tabButtons = fixture.debugElement.queryAll(By.css('button[role="tab"]'));

    tabButtons[4].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel5 = compiled.querySelector('[data-tab-panel="quality-traceability"]');
    expect(panel5?.hasAttribute('hidden')).toBe(false);
    expect(panel5?.getAttribute('tabindex')).toBe('0');
    expect(tabButtons[4].nativeElement.getAttribute('aria-selected')).toBe('true');

    const panel5Heading = panel5?.querySelector('header h3');
    expect(panel5Heading?.textContent?.trim()).toBe(
      'Kendalikan Hasil Baik, Loss, Dan Jejak Produk',
    );
    expect(panel5Heading?.classList.contains('text-[22px]')).toBe(true);
    expect(panel5Heading?.classList.contains('sm:text-[26px]')).toBe(true);
    expect(panel5Heading?.classList.contains('lg:text-[29px]')).toBe(true);

    const panel5Divider = panel5?.querySelector('[data-testid="quality-traceability-divider"]');
    expect(panel5Divider).toBeTruthy();
    expect(panel5Divider?.classList.contains('h-[2px]')).toBe(true);
    expect(panel5Divider?.classList.contains('bg-[#365AD2]')).toBe(true);

    const bannerPlaceholder = panel5?.querySelector(
      '[data-testid="quality-traceability-banner-placeholder"]',
    );
    expect(bannerPlaceholder).toBeTruthy();
    expect(bannerPlaceholder?.classList.contains('sm:w-[108px]')).toBe(true);
    expect(bannerPlaceholder?.classList.contains('sm:h-[95px]')).toBe(true);

    const bannerTitle = panel5?.querySelector('article h4');
    expect(bannerTitle?.textContent?.trim()).toBe('Quality &\nTraceability');
    expect(bannerTitle?.classList.contains('sm:text-[25px]')).toBe(true);
    expect(bannerTitle?.classList.contains('lg:text-[28px]')).toBe(true);

    expect(panel5?.querySelector('#quality-inspection-eyebrow')?.textContent?.trim()).toBe(
      'CONTOH HASIL PEMERIKSAAN / 100 UNIT',
    );

    const metricList = panel5?.querySelector('dl[data-testid="quality-inspection-grid"]');
    expect(metricList).toBeTruthy();
    expect(metricList?.classList.contains('max-w-[448px]')).toBe(true);

    const metricCards = Array.from(metricList?.querySelectorAll('[data-quality-metric]') ?? []);
    expect(metricCards.length).toBe(4);
    for (const card of metricCards) {
      expect(card.classList.contains('manufacture-metric-box')).toBe(true);
      expect(card.classList.contains('border-[1.5px]')).toBe(true);
      expect(card.classList.contains('border-[#4A7EE8]')).toBe(true);
      expect(card.querySelector('dd')?.classList.contains('font-dm-sans')).toBe(true);
    }
    expect(
      metricCards.map((card) => ({
        id: card.getAttribute('data-quality-metric'),
        label: card.querySelector('dt')?.textContent?.trim(),
        value: card.querySelector('dd')?.textContent?.trim(),
      })),
    ).toEqual([
      { id: 'good-output', label: 'Good output', value: '94' },
      { id: 'ng', label: 'NG', value: '6' },
      { id: 'ng-rework', label: 'NG → Rework', value: '4' },
      { id: 'ng-scrap', label: 'NG → Scrap', value: '2' },
    ]);

    const stageList = panel5?.querySelector('ul[role="list"][data-testid="quality-stage-list"]');
    expect(stageList).toBeTruthy();
    expect(stageList?.classList.contains('max-w-[460px]')).toBe(true);
    expect(
      Array.from(stageList?.querySelectorAll('li[data-quality-stage]') ?? []).map((s) =>
        s.textContent?.trim(),
      ),
    ).toEqual(['Assembly', 'Painting', 'Packaging']);

    expect(
      panel5?.querySelector('[data-testid="quality-traceability-footnote"]')?.textContent?.trim(),
    ).toBe(
      'MO-01 dan MO-02: material siap. MO-03: incoming, menunggu penerimaan dan inspeksi sebelum release',
    );

    const highlightCards = Array.from(
      panel5?.querySelectorAll('[data-quality-highlight-card]') ?? [],
    );
    expect(highlightCards.length).toBe(3);
    expect(highlightCards.map((c) => c.querySelector('h4')?.textContent?.trim())).toEqual([
      'Output & loss',
      'Quality checkpoint',
      'Lot & batch',
    ]);
    for (const card of highlightCards) {
      const badge = card.querySelector('h4');
      expect(badge?.classList.contains('text-[12px]')).toBe(true);
      expect(badge?.classList.contains('sm:text-[12.5px]')).toBe(true);
      expect(badge?.classList.contains('leading-tight')).toBe(true);
      expect(card.querySelector('p')?.classList.contains('text-justify')).toBe(true);
    }

    tabButtons[0].nativeElement.click();
    fixture.detectChanges();
    expect(panel5?.getAttribute('hidden')).toBe('until-found');

    panel5?.dispatchEvent(new Event('beforematch'));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTabId()).toBe('quality-traceability');
    expect(panel5?.hasAttribute('hidden')).toBe(false);
  });

  it('should render panel 06 (Production Costing & Variance) with semantic costing table, variance summary card, footnote, and 3 subgrid highlight cards', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(
      compiled.querySelector('[data-testid="costing-table-region"]')?.hasAttribute('tabindex'),
    ).toBe(false);

    const tabButtons = fixture.debugElement.queryAll(By.css('button[role="tab"]'));
    tabButtons[5].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel6 = compiled.querySelector('[data-tab-panel="costing-variance"]');
    expect(panel6?.hasAttribute('hidden')).toBe(false);
    expect(panel6?.getAttribute('tabindex')).toBe('0');
    expect(tabButtons[5].nativeElement.getAttribute('aria-selected')).toBe('true');

    const panel6Heading = panel6?.querySelector('header h3');
    expect(panel6Heading?.textContent?.trim()).toBe('Telusuri biaya sampai dampaknya pada laba');
    expect(panel6Heading?.classList.contains('text-[22px]')).toBe(true);
    expect(panel6Heading?.classList.contains('sm:text-[26px]')).toBe(true);
    expect(panel6Heading?.classList.contains('lg:text-[29px]')).toBe(true);

    const panel6Divider = panel6?.querySelector('[data-testid="costing-variance-divider"]');
    expect(panel6Divider).toBeTruthy();
    expect(panel6Divider?.classList.contains('h-[2px]')).toBe(true);
    expect(panel6Divider?.classList.contains('bg-[#365AD2]')).toBe(true);

    const bannerPlaceholder = panel6?.querySelector(
      '[data-testid="costing-variance-banner-placeholder"]',
    );
    expect(bannerPlaceholder).toBeTruthy();
    expect(bannerPlaceholder?.classList.contains('sm:w-[108px]')).toBe(true);
    expect(bannerPlaceholder?.classList.contains('sm:h-[95px]')).toBe(true);

    const bannerTitle = panel6?.querySelector('article h4');
    expect(bannerTitle?.textContent?.trim()).toBe('Production Costing &\nVariance');
    expect(bannerTitle?.classList.contains('sm:text-[25px]')).toBe(true);
    expect(bannerTitle?.classList.contains('lg:text-[28px]')).toBe(true);

    expect(panel6?.querySelector('#costing-table-eyebrow')?.textContent?.trim()).toBe(
      'CONTOH COSTING / SATU UNIT',
    );

    const tableRegion = panel6?.querySelector('[data-testid="costing-table-region"]');
    expect(tableRegion?.getAttribute('role')).toBe('region');
    expect(tableRegion?.getAttribute('aria-labelledby')).toBe('costing-table-eyebrow');
    expect(tableRegion?.getAttribute('tabindex')).toBe('0');

    const table = panel6?.querySelector('table[data-testid="costing-comparison-table"]');
    expect(table).toBeTruthy();
    expect(
      Array.from(table?.querySelectorAll('thead th[scope="col"]') ?? []).map((th) =>
        th.textContent?.trim(),
      ),
    ).toEqual(['Komponen', 'Standard', 'Actual']);

    const tableRows = Array.from(table?.querySelectorAll('tr[data-costing-row]') ?? []);
    expect(
      tableRows.map((tr) => ({
        id: tr.getAttribute('data-costing-row'),
        component: tr.querySelector('th[scope="row"]')?.textContent?.trim(),
        standard: tr.querySelector('[data-costing-standard]')?.textContent?.trim(),
        actual: tr.querySelector('[data-costing-actual]')?.textContent?.trim(),
      })),
    ).toEqual([
      { id: 'material', component: 'Material', standard: '1.364.000', actual: '1.445.840' },
      { id: 'labour', component: 'Labour', standard: '66.250', actual: '72.875' },
      { id: 'overhead', component: 'Overhead', standard: '45.500', actual: '50.050' },
      { id: 'total', component: 'Total (Rp)', standard: '1.475.750', actual: '1.568.765' },
    ]);

    const summaryList = panel6?.querySelector('dl[data-testid="costing-summary-metrics"]');
    expect(summaryList).toBeTruthy();
    expect(
      Array.from(summaryList?.querySelectorAll('[data-costing-summary]') ?? []).map((item) => ({
        id: item.getAttribute('data-costing-summary'),
        label: item.querySelector('dt')?.textContent?.trim(),
        value: item.querySelector('dd')?.textContent?.trim(),
      })),
    ).toEqual([
      { id: 'unfavourable-variance', label: 'Unfavourable variance', value: 'Rp93.015' },
      { id: 'actual-gross-profit', label: 'Laba kotor aktual', value: 'Rp792.435' },
    ]);

    expect(
      panel6?.querySelector('[data-testid="costing-variance-footnote"]')?.textContent?.trim(),
    ).toBe(
      'Bandingkan planned dengan actual dan tinjau status MO. Production complete dipisahkan dari delivery dan billing agar setiap status terbaca jelas.',
    );

    const highlightCards = Array.from(
      panel6?.querySelectorAll('[data-costing-highlight-card]') ?? [],
    );
    expect(highlightCards.length).toBe(3);
    expect(highlightCards.map((c) => c.querySelector('h4')?.textContent?.trim())).toEqual([
      'Standard & cost\nroll-up',
      'Actual & jurnal',
      'Variance &\nprofitabilitas',
    ]);
    for (const card of highlightCards) {
      const badge = card.querySelector('h4');
      expect(badge?.classList.contains('text-[12px]')).toBe(true);
      expect(badge?.classList.contains('sm:text-[12.5px]')).toBe(true);
      expect(badge?.classList.contains('leading-tight')).toBe(true);
      expect(card.querySelector('p')?.classList.contains('text-justify')).toBe(true);
    }

    tabButtons[0].nativeElement.click();
    fixture.detectChanges();
    expect(panel6?.getAttribute('hidden')).toBe('until-found');

    panel6?.dispatchEvent(new Event('beforematch'));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTabId()).toBe('costing-variance');
    expect(panel6?.hasAttribute('hidden')).toBe(false);
  });

  it('should localize heading, tabs, and all 6 panels when switching to English', async () => {
    translateService.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe(
      EN_TRANSLATIONS.MANUFACTURING_CONTROL_5.MANUFACTURE_SUBCOMP_1.TITLE,
    );
    expect(
      compiled.querySelector('[data-testid="master-data-fg-node"]')?.textContent?.trim(),
    ).toBe('Wooden Table – FG');
    expect(compiled.textContent).toContain('Build a Consistent Production Foundation');

    const tabButtons = fixture.debugElement.queryAll(By.css('button[role="tab"]'));
    tabButtons[1].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel2 = compiled.querySelector('[data-tab-panel="planning-scheduling"]');
    expect(panel2?.querySelector('header h3')?.textContent?.trim()).toBe(
      'Turn Demand Into Actionable Production Plans',
    );
    expect(panel2?.querySelector('#planning-schedule-eyebrow')?.textContent?.trim()).toBe(
      'SCHEDULE ILLUSTRATION / SHIFT 1',
    );
    expect(
      Array.from(panel2?.querySelectorAll('[data-schedule-day]') ?? []).map((d) =>
        d.textContent?.trim(),
      ),
    ).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
    expect(
      Array.from(panel2?.querySelectorAll('[data-schedule-bar]') ?? []).map((b) =>
        b.textContent?.replace(/\s+/g, ' ').trim(),
      ),
    ).toEqual([
      'Production , Monday to Tuesday',
      'Production , Tuesday to Wednesday',
      'Planned , Thursday to Friday',
    ]);
    expect(
      Array.from(panel2?.querySelectorAll('[data-planning-highlight-card]') ?? []).map((c) =>
        c.querySelector('h4')?.textContent?.trim(),
      ),
    ).toEqual(['Demand & wizard', 'Capacity & schedule', 'Release MO']);

    tabButtons[2].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel3 = compiled.querySelector('[data-tab-panel="material-planning"]');
    expect(panel3?.querySelector('header h3')?.textContent?.trim()).toBe(
      'Know What Is Ready. Act on Shortages.',
    );
    expect(panel3?.querySelector('#material-readiness-eyebrow')?.textContent?.trim()).toBe(
      'READINESS EXAMPLE / ONE MATERIAL',
    );
    expect(
      panel3
        ?.querySelector('[data-readiness-metric="current-shortage"] dt')
        ?.textContent?.trim(),
    ).toBe('Current shortage');
    expect(
      panel3?.querySelector('[data-testid="material-planning-footnote"]')?.textContent?.trim(),
    ).toBe(
      'Available = 90 – 30 = 60 kg. Once the incoming 25 kg is received and ready for use, the remaining 15 kg requirement is routed to procurement.',
    );
    expect(
      Array.from(panel3?.querySelectorAll('[data-material-highlight-card]') ?? []).map((c) =>
        c.querySelector('h4')?.textContent?.trim(),
      ),
    ).toEqual(['BOM-based\nrequirements', 'Clear\navailability', 'Booking &\nprocurement']);

    tabButtons[3].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel4 = compiled.querySelector('[data-tab-panel="execution-wip"]');
    expect(panel4?.querySelector('header h3')?.textContent?.trim()).toBe(
      'Track What Truly Happens on the Shop Floor',
    );
    expect(panel4?.querySelector('article h4')?.textContent?.trim()).toBe(
      'Track What Truly Happens\non the Shop Floor',
    );
    expect(panel4?.querySelector('#execution-wip-eyebrow')?.textContent?.trim()).toBe(
      'SCHEDULE ILLUSTRATION / SHIFT 1',
    );
    expect(
      Array.from(panel4?.querySelectorAll('[data-execution-label]') ?? []).map((l) =>
        l.textContent?.trim(),
      ),
    ).toEqual(['Assembly', 'Painting', 'Packaging']);
    expect(
      panel4?.querySelector('[data-testid="execution-wip-footnote"]')?.textContent?.trim(),
    ).toBe(
      'Compare planned against actual and review MO status. Production complete is separated from delivery and billing so every status remains clear.',
    );
    expect(
      Array.from(panel4?.querySelectorAll('[data-execution-highlight-card]') ?? []).map((c) =>
        c.querySelector('h4')?.textContent?.trim(),
      ),
    ).toEqual(['Actual material', 'Routing & WIP', 'Progress &\ncompletion']);

    tabButtons[4].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel5 = compiled.querySelector('[data-tab-panel="quality-traceability"]');
    expect(panel5?.querySelector('header h3')?.textContent?.trim()).toBe(
      'Control Good Output, Loss, and Product Lineage',
    );
    expect(panel5?.querySelector('#quality-inspection-eyebrow')?.textContent?.trim()).toBe(
      'INSPECTION EXAMPLE / 100 UNITS',
    );
    expect(
      panel5?.querySelector('[data-quality-metric="ng-scrap"] dt')?.textContent?.trim(),
    ).toBe('NG → Scrap');
    expect(
      Array.from(panel5?.querySelectorAll('[data-quality-stage]') ?? []).map((s) =>
        s.textContent?.trim(),
      ),
    ).toEqual(['Assembly', 'Painting', 'Packaging']);
    expect(
      panel5?.querySelector('[data-testid="quality-traceability-footnote"]')?.textContent?.trim(),
    ).toBe(
      'MO-01 and MO-02: materials ready. MO-03: incoming, awaiting receipt and inspection before release',
    );
    expect(
      Array.from(panel5?.querySelectorAll('[data-quality-highlight-card]') ?? []).map((c) =>
        c.querySelector('h4')?.textContent?.trim(),
      ),
    ).toEqual(['Output & loss', 'Quality checkpoint', 'Lot & batch']);

    tabButtons[5].nativeElement.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const panel6 = compiled.querySelector('[data-tab-panel="costing-variance"]');
    expect(panel6?.querySelector('header h3')?.textContent?.trim()).toBe(
      'Trace Costs Through to Profit Impact',
    );
    expect(panel6?.querySelector('#costing-table-eyebrow')?.textContent?.trim()).toBe(
      'COSTING EXAMPLE / ONE UNIT',
    );
    expect(
      Array.from(panel6?.querySelectorAll('thead th[scope="col"]') ?? []).map((th) =>
        th.textContent?.trim(),
      ),
    ).toEqual(['Component', 'Standard', 'Actual']);
    expect(
      panel6
        ?.querySelector('[data-costing-summary="actual-gross-profit"] dt')
        ?.textContent?.trim(),
    ).toBe('Actual gross profit');
    expect(
      panel6?.querySelector('[data-testid="costing-variance-footnote"]')?.textContent?.trim(),
    ).toBe(
      'Compare planned against actual and review MO status. Production complete is separated from delivery and billing so every status remains clear.',
    );
    expect(
      Array.from(panel6?.querySelectorAll('[data-costing-highlight-card]') ?? []).map((c) =>
        c.querySelector('h4')?.textContent?.trim(),
      ),
    ).toEqual(['Standard & cost\nroll-up', 'Actual & journal', 'Variance &\nprofitability']);
  });
});
