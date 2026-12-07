import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface InventoryDashboardKpi {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
  readonly captionKey: string;
}

interface InventoryWorkloadItem {
  readonly id: string;
  readonly labelId: string;
  readonly labelKey: string;
  readonly count: number;
  readonly progressValue: number;
  readonly progressMax: number;
}

interface InventoryExceptionItem {
  readonly id: string;
  readonly titleKey: string;
  readonly actionKey: string;
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-inventory-subcomp-3',
  templateUrl: './inventory-subcomp-3.html',
  styleUrl: './inventory-subcomp-3.css',
  host: {
    class: 'block w-full',
  },
})
export class InventorySubcomp3 {
  readonly kpis: readonly InventoryDashboardKpi[] = [
    {
      id: 'total-stock-units',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.TOTAL_STOCK_UNITS.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.TOTAL_STOCK_UNITS.VALUE',
      captionKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.TOTAL_STOCK_UNITS.CAPTION',
    },
    {
      id: 'allocated',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.ALLOCATED.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.ALLOCATED.VALUE',
      captionKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.ALLOCATED.CAPTION',
    },
    {
      id: 'incoming',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.INCOMING.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.INCOMING.VALUE',
      captionKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.INCOMING.CAPTION',
    },
    {
      id: 'below-min-stock',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.BELOW_MIN_STOCK.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.BELOW_MIN_STOCK.VALUE',
      captionKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.BELOW_MIN_STOCK.CAPTION',
    },
    {
      id: 'stock-accuracy',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.STOCK_ACCURACY.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.STOCK_ACCURACY.VALUE',
      captionKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.KPIS.STOCK_ACCURACY.CAPTION',
    },
  ];

  readonly workloadItems: readonly InventoryWorkloadItem[] = [
    {
      id: 'pending-receiving',
      labelId: 'workload-pending-receiving',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.WORKLOAD.ITEMS.PENDING_RECEIVING',
      count: 34,
      progressValue: 73,
      progressMax: 100,
    },
    {
      id: 'pending-picking',
      labelId: 'workload-pending-picking',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.WORKLOAD.ITEMS.PENDING_PICKING',
      count: 28,
      progressValue: 60,
      progressMax: 100,
    },
    {
      id: 'open-transfer',
      labelId: 'workload-open-transfer',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.WORKLOAD.ITEMS.OPEN_TRANSFER',
      count: 6,
      progressValue: 27,
      progressMax: 100,
    },
  ];

  readonly exceptionItems: readonly InventoryExceptionItem[] = [
    {
      id: 'below-min-stock',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.EXCEPTIONS.ITEMS.BELOW_MIN_STOCK.TITLE',
      actionKey:
        'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.EXCEPTIONS.ITEMS.BELOW_MIN_STOCK.ACTION',
    },
    {
      id: 'open-adjustment',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.EXCEPTIONS.ITEMS.OPEN_ADJUSTMENT.TITLE',
      actionKey:
        'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.EXCEPTIONS.ITEMS.OPEN_ADJUSTMENT.ACTION',
    },
    {
      id: 'slow-moving-items',
      titleKey:
        'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.EXCEPTIONS.ITEMS.SLOW_MOVING_ITEMS.TITLE',
      actionKey:
        'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_3.EXCEPTIONS.ITEMS.SLOW_MOVING_ITEMS.ACTION',
    },
  ];
}
