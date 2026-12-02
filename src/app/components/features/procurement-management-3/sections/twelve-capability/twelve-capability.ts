import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface ProcurementCapabilityItem {
  readonly id: string;
  readonly titleKey: string;
  readonly descriptionKey: string;
  readonly imageSrc: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly illustrationWidthCqi: string;
  readonly offsetX: string;
  readonly offsetY: string;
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
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MRP_DRIVEN_PURCHASE.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MRP_DRIVEN_PURCHASE.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/cost.svg',
      imageWidth: 212,
      imageHeight: 235,
      illustrationWidthCqi: '34cqi',
      offsetX: '0%',
      offsetY: '2%',
    },
    {
      id: 'minimum-stock',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MINIMUM_STOCK.TITLE',
      descriptionKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.MINIMUM_STOCK.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/bom.svg',
      imageWidth: 308,
      imageHeight: 268,
      illustrationWidthCqi: '49cqi',
      offsetX: '7%',
      offsetY: '5%',
    },
    {
      id: 'purchase-requisition',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PURCHASE_REQUISITION.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PURCHASE_REQUISITION.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/quotation.svg',
      imageWidth: 308,
      imageHeight: 260,
      illustrationWidthCqi: '49cqi',
      offsetX: '4%',
      offsetY: '2%',
    },
    {
      id: 'request-for-quotation',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.REQUEST_FOR_QUOTATION.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.REQUEST_FOR_QUOTATION.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/flexible.svg',
      imageWidth: 279,
      imageHeight: 228,
      illustrationWidthCqi: '45cqi',
      offsetX: '7%',
      offsetY: '5%',
    },
    {
      id: 'quotation-bid-tabulation',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.QUOTATION_BID_TABULATION.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.QUOTATION_BID_TABULATION.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/credit.svg',
      imageWidth: 200,
      imageHeight: 248,
      illustrationWidthCqi: '34cqi',
      offsetX: '5%',
      offsetY: '6%',
    },
    {
      id: 'supplier-product-mapping',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_MAPPING.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_MAPPING.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/fg.svg',
      imageWidth: 279,
      imageHeight: 245,
      illustrationWidthCqi: '46cqi',
      offsetX: '4%',
      offsetY: '3%',
    },
    {
      id: 'supplier-product-alias',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_ALIAS.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.SUPPLIER_PRODUCT_ALIAS.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/so.svg',
      imageWidth: 328,
      imageHeight: 256,
      illustrationWidthCqi: '53cqi',
      offsetX: '7%',
      offsetY: '6%',
    },
    {
      id: 'pricing-discount-moq',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PRICING_DISCOUNT_MOQ.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PRICING_DISCOUNT_MOQ.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/logistik.svg',
      imageWidth: 350,
      imageHeight: 216,
      illustrationWidthCqi: '46cqi',
      offsetX: '7%',
      offsetY: '4%',
    },
    {
      id: 'credit-purchase-terms',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.CREDIT_PURCHASE_TERMS.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.CREDIT_PURCHASE_TERMS.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/delivery.svg',
      imageWidth: 243,
      imageHeight: 252,
      illustrationWidthCqi: '40cqi',
      offsetX: '2%',
      offsetY: '2%',
    },
    {
      id: 'po-receiving-control',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PO_RECEIVING_CONTROL.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PO_RECEIVING_CONTROL.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/order.svg',
      imageWidth: 280,
      imageHeight: 274,
      illustrationWidthCqi: '46cqi',
      offsetX: '6%',
      offsetY: '5%',
    },
    {
      id: 'procure-to-pay-tracking',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PROCURE_TO_PAY_TRACKING.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.PROCURE_TO_PAY_TRACKING.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/delivery.svg',
      imageWidth: 243,
      imageHeight: 252,
      illustrationWidthCqi: '40cqi',
      offsetX: '2%',
      offsetY: '2%',
    },
    {
      id: 'timeliness-dashboard',
      titleKey: 'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.TIMELINESS_DASHBOARD.TITLE',
      descriptionKey:
        'PROCUREMENT_MANAGEMENT_3.TWELVE_CAPABILITY.CARDS.TIMELINESS_DASHBOARD.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/order.svg',
      imageWidth: 280,
      imageHeight: 274,
      illustrationWidthCqi: '46cqi',
      offsetX: '6%',
      offsetY: '5%',
    },
  ];
}
