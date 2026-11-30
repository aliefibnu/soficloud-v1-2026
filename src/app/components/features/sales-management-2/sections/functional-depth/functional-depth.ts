import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface FunctionalCapabilityItem {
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
  imports: [NgOptimizedImage, TranslatePipe],
  selector: 'app-functional-depth',
  styleUrl: './functional-depth.css',
  templateUrl: './functional-depth.html',
  host: {
    class: 'block w-full',
  },
})
export class FunctionalDepth {
  protected readonly capabilities: readonly FunctionalCapabilityItem[] = [
    {
      id: 'cost-estimation',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.COST_ESTIMATION.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.COST_ESTIMATION.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/cost.svg',
      imageWidth: 212,
      imageHeight: 235,
      illustrationWidthCqi: '34cqi',
      offsetX: '0%',
      offsetY: '2%',
    },
    {
      id: 'bom-routing',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.BOM_ROUTING.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.BOM_ROUTING.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/bom.svg',
      imageWidth: 308,
      imageHeight: 268,
      illustrationWidthCqi: '49cqi',
      offsetX: '7%',
      offsetY: '5%',
    },
    {
      id: 'quotation-so',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.QUOTATION_SO.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.QUOTATION_SO.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/quotation.svg',
      imageWidth: 308,
      imageHeight: 260,
      illustrationWidthCqi: '49cqi',
      offsetX: '4%',
      offsetY: '2%',
    },
    {
      id: 'flexible-pricing',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.FLEXIBLE_PRICING.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.FLEXIBLE_PRICING.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/flexible.svg',
      imageWidth: 279,
      imageHeight: 228,
      illustrationWidthCqi: '45cqi',
      offsetX: '7%',
      offsetY: '5%',
    },
    {
      id: 'credit-limit',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.CREDIT_LIMIT.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.CREDIT_LIMIT.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/credit.svg',
      imageWidth: 200,
      imageHeight: 248,
      illustrationWidthCqi: '34cqi',
      offsetX: '5%',
      offsetY: '6%',
    },
    {
      id: 'fg-reservation',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.FG_RESERVATION.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.FG_RESERVATION.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/fg.svg',
      imageWidth: 279,
      imageHeight: 245,
      illustrationWidthCqi: '46cqi',
      offsetX: '4%',
      offsetY: '3%',
    },
    {
      id: 'so-production',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.SO_PRODUCTION.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.SO_PRODUCTION.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/so.svg',
      imageWidth: 328,
      imageHeight: 256,
      illustrationWidthCqi: '53cqi',
      offsetX: '7%',
      offsetY: '6%',
    },
    {
      id: 'logistics-packing',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.LOGISTICS_PACKING.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.LOGISTICS_PACKING.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/logistik.svg',
      imageWidth: 350,
      imageHeight: 216,
      illustrationWidthCqi: '46cqi',
      offsetX: '7%',
      offsetY: '4%',
    },
    {
      id: 'delivery-invoice',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.DELIVERY_INVOICE.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.DELIVERY_INVOICE.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/delivery.svg',
      imageWidth: 243,
      imageHeight: 252,
      illustrationWidthCqi: '40cqi',
      offsetX: '2%',
      offsetY: '2%',
    },
    {
      id: 'order-to-cash',
      titleKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.ORDER_TO_CASH.TITLE',
      descriptionKey: 'SALES_MANAGEMENT_2.FUNCTIONAL_DEPTH.CARDS.ORDER_TO_CASH.DESCRIPTION',
      imageSrc: '/images/landing/features/2/functional-depth/order.svg',
      imageWidth: 280,
      imageHeight: 274,
      illustrationWidthCqi: '46cqi',
      offsetX: '6%',
      offsetY: '5%',
    },
  ];
}
