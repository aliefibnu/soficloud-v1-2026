import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface P2pJourneyStep {
  readonly id: string;
  readonly number: string;
  readonly titleKey: string;
  readonly codeKey: string;
  readonly metricKey: string;
}

export interface P2pSummaryItem {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
}

@Component({
  selector: 'app-p2p-tracking',
  imports: [TranslatePipe],
  templateUrl: './p2p-tracking.html',
  styleUrl: './p2p-tracking.css',
  host: {
    class: 'block w-full',
  },
})
export class P2pTracking {
  readonly journeySteps: readonly P2pJourneyStep[] = [
    {
      id: 'purchase-requisition',
      number: '01',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PURCHASE_REQUISITION.TITLE',
      codeKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PURCHASE_REQUISITION.CODE',
      metricKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PURCHASE_REQUISITION.METRIC',
    },
    {
      id: 'request-quotation',
      number: '02',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.REQUEST_QUOTATION.TITLE',
      codeKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.REQUEST_QUOTATION.CODE',
      metricKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.REQUEST_QUOTATION.METRIC',
    },
    {
      id: 'bid-tabulation',
      number: '03',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.BID_TABULATION.TITLE',
      codeKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.BID_TABULATION.CODE',
      metricKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.BID_TABULATION.METRIC',
    },
    {
      id: 'purchase-order',
      number: '04',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PURCHASE_ORDER.TITLE',
      codeKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PURCHASE_ORDER.CODE',
      metricKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PURCHASE_ORDER.METRIC',
    },
    {
      id: 'goods-receipt',
      number: '05',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.GOODS_RECEIPT.TITLE',
      codeKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.GOODS_RECEIPT.CODE',
      metricKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.GOODS_RECEIPT.METRIC',
    },
    {
      id: 'supplier-invoice',
      number: '06',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.SUPPLIER_INVOICE.TITLE',
      codeKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.SUPPLIER_INVOICE.CODE',
      metricKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.SUPPLIER_INVOICE.METRIC',
    },
    {
      id: 'payment',
      number: '07',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PAYMENT.TITLE',
      codeKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PAYMENT.CODE',
      metricKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.STEPS.PAYMENT.METRIC',
    },
  ];

  readonly summaryItems: readonly P2pSummaryItem[] = [
    {
      id: 'pr-doc',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.PR_DOC.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.PR_DOC.VALUE',
    },
    {
      id: 'po-value',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.PO_VALUE.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.PO_VALUE.VALUE',
    },
    {
      id: 'received',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.RECEIVED.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.RECEIVED.VALUE',
    },
    {
      id: 'paid',
      labelKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.PAID.LABEL',
      valueKey: 'PROCUREMENT_MANAGEMENT_3.P2P_TRACKING.SUMMARY.PAID.VALUE',
    },
  ];
}
