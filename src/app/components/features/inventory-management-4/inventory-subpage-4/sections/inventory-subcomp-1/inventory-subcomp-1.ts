import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface InventoryJourneyStep {
  readonly id: string;
  readonly number: string;
  readonly titleKey: string;
  readonly detailKey: string;
}

interface InventoryJourneySummaryItem {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-inventory-subcomp-1',
  templateUrl: './inventory-subcomp-1.html',
  styleUrl: './inventory-subcomp-1.css',
  host: {
    class: 'block w-full',
  },
})
export class InventorySubcomp1 {
  readonly journeySteps: readonly InventoryJourneyStep[] = [
    {
      id: 'production-source',
      number: '01',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.PRODUCTION_SOURCE.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.PRODUCTION_SOURCE.DETAIL',
    },
    {
      id: 'goods-receipt',
      number: '02',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.GOODS_RECEIPT.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.GOODS_RECEIPT.DETAIL',
    },
    {
      id: 'warehouse',
      number: '03',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.WAREHOUSE.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.WAREHOUSE.DETAIL',
    },
    {
      id: 'storage',
      number: '04',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.STORAGE.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.STORAGE.DETAIL',
    },
    {
      id: 'internal-transfer',
      number: '05',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.INTERNAL_TRANSFER.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.INTERNAL_TRANSFER.DETAIL',
    },
    {
      id: 'allocation',
      number: '06',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.ALLOCATION.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.ALLOCATION.DETAIL',
    },
    {
      id: 'picking',
      number: '07',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.PICKING.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.PICKING.DETAIL',
    },
    {
      id: 'shipment-issue',
      number: '08',
      titleKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.SHIPMENT_ISSUE.TITLE',
      detailKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.STEPS.SHIPMENT_ISSUE.DETAIL',
    },
  ];

  readonly summaryItems: readonly InventoryJourneySummaryItem[] = [
    {
      id: 'purchase-requisition',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.PURCHASE_REQUISITION.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.PURCHASE_REQUISITION.VALUE',
    },
    {
      id: 'po-value',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.PO_VALUE.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.PO_VALUE.VALUE',
    },
    {
      id: 'received',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.RECEIVED.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.RECEIVED.VALUE',
    },
    {
      id: 'paid',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.PAID.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_1.SUMMARY.PAID.VALUE',
    },
  ];
}
