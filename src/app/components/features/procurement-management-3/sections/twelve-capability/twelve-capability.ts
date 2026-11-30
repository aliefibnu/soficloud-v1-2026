import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface ProcurementCapabilityItem {
  readonly id: string;
  readonly eyebrowKey: string;
  readonly titleKey: string;
  readonly descriptionKey: string;
  readonly imageSrc?: string;
  readonly imageWidth?: number;
  readonly imageHeight?: number;
  readonly illustrationWidthCqi?: string;
  readonly offsetX?: string;
  readonly offsetY?: string;
}

@Component({
  selector: 'app-twelve-capability',
  imports: [NgOptimizedImage, TranslatePipe],
  templateUrl: './twelve-capability.html',
  styleUrl: './twelve-capability.css',
  host: {
    class: 'block w-full',
  },
})
export class TwelveCapability {
  readonly capabilities: readonly ProcurementCapabilityItem[] = [
    {
      id: 'mrp-driven-purchase',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MRP_DRIVEN_PURCHASE.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MRP_DRIVEN_PURCHASE.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MRP_DRIVEN_PURCHASE.DESCRIPTION',
    },
    {
      id: 'minimum-stock',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MINIMUM_STOCK.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MINIMUM_STOCK.TITLE',
      descriptionKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MINIMUM_STOCK.DESCRIPTION',
    },
    {
      id: 'purchase-requisition',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PURCHASE_REQUISITION.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PURCHASE_REQUISITION.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PURCHASE_REQUISITION.DESCRIPTION',
    },
    {
      id: 'request-for-quotation',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.REQUEST_FOR_QUOTATION.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.REQUEST_FOR_QUOTATION.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.REQUEST_FOR_QUOTATION.DESCRIPTION',
    },
    {
      id: 'quotation-bid-tabulation',
      eyebrowKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.QUOTATION_BID_TABULATION.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.QUOTATION_BID_TABULATION.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.QUOTATION_BID_TABULATION.DESCRIPTION',
    },
    {
      id: 'supplier-product-mapping',
      eyebrowKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_MAPPING.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_MAPPING.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_MAPPING.DESCRIPTION',
    },
    {
      id: 'supplier-product-alias',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_ALIAS.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_ALIAS.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_ALIAS.DESCRIPTION',
    },
    {
      id: 'pricing-discount-moq',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PRICING_DISCOUNT_MOQ.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PRICING_DISCOUNT_MOQ.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PRICING_DISCOUNT_MOQ.DESCRIPTION',
    },
    {
      id: 'credit-purchase-terms',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.CREDIT_PURCHASE_TERMS.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.CREDIT_PURCHASE_TERMS.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.CREDIT_PURCHASE_TERMS.DESCRIPTION',
    },
    {
      id: 'po-receiving-control',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PO_RECEIVING_CONTROL.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PO_RECEIVING_CONTROL.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PO_RECEIVING_CONTROL.DESCRIPTION',
    },
    {
      id: 'procure-to-pay-tracking',
      eyebrowKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PROCURE_TO_PAY_TRACKING.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PROCURE_TO_PAY_TRACKING.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PROCURE_TO_PAY_TRACKING.DESCRIPTION',
    },
    {
      id: 'timeliness-dashboard',
      eyebrowKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.TIMELINESS_DASHBOARD.EYEBROW',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.TIMELINESS_DASHBOARD.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.TIMELINESS_DASHBOARD.DESCRIPTION',
    },
  ];
}
