import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('../../pages/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'pemantauan-realtime',
    loadComponent: () =>
      import('../../pages/business-control/business-realtime/business-realtime').then(
        (m) => m.BusinessRealtime,
      ),
  },
  {
    path: 'proses-terhubung',
    loadComponent: () =>
      import('../../pages/business-control/connected-process/connected-process').then(
        (m) => m.ConnectedProcess,
      ),
  },
  {
    path: 'alur-kerja-persetujuan',
    loadComponent: () =>
      import('../../pages/business-control/smart-workflow/smart-workflow').then(
        (m) => m.SmartWorkflow,
      ),
  },
  {
    path: 'jadwalkan-demo',
    loadComponent: () =>
      import('../../pages/schedule-demo/schedule-demo').then((m) => m.ScheduleDemo),
  },
  {
    path: 'kenali-soficloud',
    loadComponent: () =>
      import('../../pages/recognize-sofi/recognize-sofi').then((m) => m.RecognizeSofi),
  },
  {
    path: 'fitur/manajemen-keuangan',
    loadComponent: () =>
      import('../../pages/features/financial-management-1/financial-management-1').then(
        (m) => m.FinancialManagement1,
      ),
  },
  {
    path: 'fitur/manajemen-keuangan/lanjutan',
    loadComponent: () =>
      import('../../pages/features/financial-management-1/financial-subpage-1/financial-subpage-1').then(
        (m) => m.FinancialSubpage1,
      ),
  },
  {
    path: 'fitur/manajemen-penjualan',
    loadComponent: () =>
      import('../../pages/features/sales-management-2/sales-management-2').then(
        (m) => m.SalesManagement2,
      ),
  },
  {
    path: 'fitur/manajemen-penjualan/lanjutan',
    loadComponent: () =>
      import('../../pages/features/sales-management-2/sales-subpage-2/sales-subpage-2').then(
        (m) => m.SalesSubpage2,
      ),
  },
  {
    path: 'fitur/manajemen-pengadaan',
    loadComponent: () =>
      import('../../pages/features/procurement-management-3/procurement-management-3').then(
        (m) => m.ProcurementManagement3,
      ),
  },
  {
    path: 'fitur/manajemen-persediaan',
    loadComponent: () =>
      import('../../pages/features/inventory-management-4/inventory-management-4').then(
        (m) => m.InventoryManagement4,
      ),
  },
  {
    path: 'fitur/kontrol-manufaktur',
    loadComponent: () =>
      import('../../pages/features/manufacturing-control-5/manufacturing-control-5').then(
        (m) => m.ManufacturingControl5,
      ),
  },
  {
    path: 'fitur/manajemen-pengadaan/lanjutan',
    loadComponent: () =>
      import('../../pages/features/procurement-management-3/procurement-subpage-3/procurement-subpage-3').then(
        (m) => m.ProcurementSubpage3,
      ),
  },
  {
    path: 'fitur/manajemen-persediaan/lanjutan',
    loadComponent: () =>
      import('../../pages/features/inventory-management-4/inventory-subpage-4/inventory-subpage-4').then(
        (m) => m.InventorySubpage4,
      ),
  },
  {
    path: 'fitur/kontrol-manufaktur/lanjutan',
    loadComponent: () =>
      import('../../pages/features/manufacturing-control-5/manufacturing-subpage-5/manufacturing-subpage-5').then(
        (m) => m.ManufacturingSubpage5,
      ),
  },
];
