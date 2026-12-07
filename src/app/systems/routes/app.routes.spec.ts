import { routes } from './app.routes';
import { Route } from '@angular/router';

describe('app.routes', () => {
  it('should include the pemantauan-realtime route', () => {
    const businessRealtimeRoute = routes.find(
      (r: Route) => r.path === 'pemantauan-realtime',
    );
    expect(businessRealtimeRoute).toBeDefined();
    expect(businessRealtimeRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the BusinessRealtime component', async () => {
    const businessRealtimeRoute = routes.find(
      (r: Route) => r.path === 'pemantauan-realtime',
    );
    const loadedComponent = await (
      businessRealtimeRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the proses-terhubung route', () => {
    const connectedProcessRoute = routes.find(
      (r: Route) => r.path === 'proses-terhubung',
    );
    expect(connectedProcessRoute).toBeDefined();
    expect(connectedProcessRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the ConnectedProcess component', async () => {
    const connectedProcessRoute = routes.find(
      (r: Route) => r.path === 'proses-terhubung',
    );
    const loadedComponent = await (
      connectedProcessRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the jadwalkan-demo route', () => {
    const scheduleDemoRoute = routes.find(
      (r: Route) => r.path === 'jadwalkan-demo',
    );
    expect(scheduleDemoRoute).toBeDefined();
    expect(scheduleDemoRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the ScheduleDemo component', async () => {
    const scheduleDemoRoute = routes.find(
      (r: Route) => r.path === 'jadwalkan-demo',
    );
    const loadedComponent = await (
      scheduleDemoRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the alur-kerja-persetujuan route', () => {
    const smartWorkflowRoute = routes.find(
      (r: Route) => r.path === 'alur-kerja-persetujuan',
    );
    expect(smartWorkflowRoute).toBeDefined();
    expect(smartWorkflowRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the SmartWorkflow component', async () => {
    const smartWorkflowRoute = routes.find(
      (r: Route) => r.path === 'alur-kerja-persetujuan',
    );
    const loadedComponent = await (
      smartWorkflowRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the kenali-soficloud route', () => {
    const recognizeSofiRoute = routes.find(
      (r: Route) => r.path === 'kenali-soficloud',
    );
    expect(recognizeSofiRoute).toBeDefined();
    expect(recognizeSofiRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the RecognizeSofi component', async () => {
    const recognizeSofiRoute = routes.find(
      (r: Route) => r.path === 'kenali-soficloud',
    );
    const loadedComponent = await (
      recognizeSofiRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the fitur/manajemen-keuangan route', () => {
    const financialManagementRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-keuangan',
    );
    expect(financialManagementRoute).toBeDefined();
    expect(financialManagementRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the FinancialManagement1 component', async () => {
    const financialManagementRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-keuangan',
    );
    const loadedComponent = await (
      financialManagementRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the fitur/manajemen-keuangan/lanjutan route', () => {
    const financialSubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-keuangan/lanjutan',
    );
    expect(financialSubpageRoute).toBeDefined();
    expect(financialSubpageRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the FinancialSubpage1 component', async () => {
    const financialSubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-keuangan/lanjutan',
    );
    const loadedComponent = await (
      financialSubpageRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the fitur/manajemen-penjualan route', () => {
    const salesManagementRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-penjualan',
    );
    expect(salesManagementRoute).toBeDefined();
    expect(salesManagementRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the SalesManagement2 component', async () => {
    const salesManagementRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-penjualan',
    );
    const loadedComponent = await (
      salesManagementRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the fitur/manajemen-penjualan/lanjutan route', () => {
    const salesSubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-penjualan/lanjutan',
    );
    expect(salesSubpageRoute).toBeDefined();
    expect(salesSubpageRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the SalesSubpage2 component', async () => {
    const salesSubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-penjualan/lanjutan',
    );
    const loadedComponent = await (
      salesSubpageRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the fitur/manajemen-pengadaan route', () => {
    const procurementManagementRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-pengadaan',
    );
    expect(procurementManagementRoute).toBeDefined();
    expect(procurementManagementRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the ProcurementManagement3 component', async () => {
    const procurementManagementRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-pengadaan',
    );
    const loadedComponent = await (
      procurementManagementRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include and lazy load the fitur/manajemen-persediaan route', async () => {
    const inventoryManagementRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-persediaan',
    );
    expect(inventoryManagementRoute).toBeDefined();
    expect(inventoryManagementRoute?.loadComponent).toBeDefined();

    const loadedComponent = await (
      inventoryManagementRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include and lazy load the fitur/kontrol-manufaktur route', async () => {
    const manufacturingControlRoute = routes.find(
      (r: Route) => r.path === 'fitur/kontrol-manufaktur',
    );
    expect(manufacturingControlRoute).toBeDefined();
    expect(manufacturingControlRoute?.loadComponent).toBeDefined();

    const loadedComponent = await (
      manufacturingControlRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include the fitur/manajemen-pengadaan/lanjutan route', () => {
    const procurementSubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-pengadaan/lanjutan',
    );
    expect(procurementSubpageRoute).toBeDefined();
    expect(procurementSubpageRoute?.loadComponent).toBeDefined();
  });

  it('should lazy load the ProcurementSubpage3 component', async () => {
    const procurementSubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-pengadaan/lanjutan',
    );
    const loadedComponent = await (
      procurementSubpageRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include and lazy load the fitur/manajemen-persediaan/lanjutan route', async () => {
    const inventorySubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/manajemen-persediaan/lanjutan',
    );
    expect(inventorySubpageRoute).toBeDefined();
    expect(inventorySubpageRoute?.loadComponent).toBeDefined();

    const loadedComponent = await (
      inventorySubpageRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });

  it('should include and lazy load the fitur/kontrol-manufaktur/lanjutan route', async () => {
    const manufacturingSubpageRoute = routes.find(
      (r: Route) => r.path === 'fitur/kontrol-manufaktur/lanjutan',
    );
    expect(manufacturingSubpageRoute).toBeDefined();
    expect(manufacturingSubpageRoute?.loadComponent).toBeDefined();

    const loadedComponent = await (
      manufacturingSubpageRoute?.loadComponent as () => Promise<unknown>
    )();
    expect(loadedComponent).toBeDefined();
  });
});
