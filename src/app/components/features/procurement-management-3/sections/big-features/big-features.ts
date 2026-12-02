import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface DemandFlowStep {
  readonly id: string;
  readonly iconSrc: string;
  readonly iconWidth: number;
  readonly iconHeight: number;
  readonly titleKey: string;
  readonly subtitleKey: string;
}

export interface SupplierPriceRow {
  readonly id: string;
  readonly supplierKey: string;
  readonly unitPriceKey: string;
  readonly termKey: string;
  readonly resultKey: string;
}

export interface ApprovalSequenceStep {
  readonly id: string;
  readonly stepNumber: number;
  readonly roleKey: string;
  readonly state: 'approved' | 'pending';
}

export interface TransactionMetricRow {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
}

@Component({
  selector: 'app-big-features',
  imports: [NgOptimizedImage, TranslatePipe],
  templateUrl: './big-features.html',
  styleUrl: './big-features.css',
  host: {
    class: 'block w-full',
  },
})
export class BigFeatures {
  readonly ribbonBackground =
    'linear-gradient(108.08deg, #D7E4FA 12.76%, #EBF2FD 69.26%, rgba(169, 196, 241, 0.4) 111.44%)';
  readonly resultBadgeGradient = 'linear-gradient(90deg, #0D9596 0%, #10BFC1 100%)';

  readonly demandSteps: readonly DemandFlowStep[] = [
    {
      id: 'manufacturing-order',
      iconSrc: '/images/landing/features/2/manufacturing-order.svg',
      iconWidth: 53,
      iconHeight: 47,
      titleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.MANUFACTURING_ORDER.TITLE',
      subtitleKey:
        'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.MANUFACTURING_ORDER.SUBTITLE',
    },
    {
      id: 'mrp-requirement',
      iconSrc: '/images/landing/features/2/mrg-replacement.svg',
      iconWidth: 51,
      iconHeight: 49,
      titleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.MRP_REQUIREMENT.TITLE',
      subtitleKey:
        'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.MRP_REQUIREMENT.SUBTITLE',
    },
    {
      id: 'shortage',
      iconSrc: '/images/landing/features/2/shortage.svg',
      iconWidth: 51,
      iconHeight: 48,
      titleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.SHORTAGE.TITLE',
      subtitleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.SHORTAGE.SUBTITLE',
    },
    {
      id: 'purchase-requisition',
      iconSrc: '/images/landing/features/2/purchase-requistion.svg',
      iconWidth: 49,
      iconHeight: 49,
      titleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.PURCHASE_REQUISITION.TITLE',
      subtitleKey:
        'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.PURCHASE_REQUISITION.SUBTITLE',
    },
    {
      id: 'rfq-po',
      iconSrc: '/images/landing/features/2/rfg-po.svg',
      iconWidth: 48,
      iconHeight: 48,
      titleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.RFQ_PO.TITLE',
      subtitleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.DEMAND_CARD.STEPS.RFQ_PO.SUBTITLE',
    },
  ];

  readonly supplierRows: readonly SupplierPriceRow[] = [
    {
      id: 'pt-alpha-material',
      supplierKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_1.SUPPLIER',
      unitPriceKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_1.UNIT_PRICE',
      termKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_1.TERM',
      resultKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_1.RESULT',
    },
    {
      id: 'pt-mitra-industri',
      supplierKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_2.SUPPLIER',
      unitPriceKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_2.UNIT_PRICE',
      termKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_2.TERM',
      resultKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_2.RESULT',
    },
    {
      id: 'global-supply',
      supplierKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_3.SUPPLIER',
      unitPriceKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_3.UNIT_PRICE',
      termKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_3.TERM',
      resultKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.PRICE_CARD.ROWS.ROW_3.RESULT',
    },
  ];

  readonly approvalSteps: readonly ApprovalSequenceStep[] = [
    {
      id: 'purchasing-manager',
      stepNumber: 1,
      roleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.GOVERNANCE_CARD.STEPS.PURCHASING_MANAGER',
      state: 'approved',
    },
    {
      id: 'finance-controller',
      stepNumber: 2,
      roleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.GOVERNANCE_CARD.STEPS.FINANCE_CONTROLLER',
      state: 'approved',
    },
    {
      id: 'director',
      stepNumber: 3,
      roleKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.GOVERNANCE_CARD.STEPS.DIRECTOR',
      state: 'pending',
    },
  ];

  readonly transactionMetrics: readonly TransactionMetricRow[] = [
    {
      id: 'pr-value',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.PR_VALUE.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.PR_VALUE.VALUE',
    },
    {
      id: 'po-value',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.PO_VALUE.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.PO_VALUE.VALUE',
    },
    {
      id: 'received',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.RECEIVED.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.RECEIVED.VALUE',
    },
    {
      id: 'paid',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.PAID.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.BIG_FEATURES.VISIBILITY_CARD.METRICS.PAID.VALUE',
    },
  ];
}
