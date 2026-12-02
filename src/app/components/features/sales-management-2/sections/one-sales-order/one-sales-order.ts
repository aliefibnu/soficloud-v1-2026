import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface PerspectiveMetric {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
}

export interface PerspectiveCard {
  readonly id: string;
  readonly number: string;
  readonly tagKey: string;
  readonly titleKey: string;
  readonly metrics: readonly PerspectiveMetric[];
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-one-sales-order',
  styleUrl: './one-sales-order.css',
  templateUrl: './one-sales-order.html',
  host: {
    class: 'block w-full',
  },
})
export class OneSalesOrder {
  protected readonly cards: readonly PerspectiveCard[] = [
    {
      id: 'order',
      number: '01',
      tagKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.TAG',
      titleKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.TITLE',
      metrics: [
        {
          id: 'order-value',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M1.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M1.VALUE',
        },
        {
          id: 'price-category',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M2.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M2.VALUE',
        },
        {
          id: 'est-margin',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M3.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M3.VALUE',
        },
        {
          id: 'requested-date',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M4.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.ORDER.METRICS.M4.VALUE',
        },
      ],
    },
    {
      id: 'fulfillment',
      number: '02',
      tagKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.TAG',
      titleKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.TITLE',
      metrics: [
        {
          id: 'fg-available',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M1.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M1.VALUE',
        },
        {
          id: 'reserved',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M2.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M2.VALUE',
        },
        {
          id: 'outstanding',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M3.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M3.VALUE',
        },
        {
          id: 'production',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M4.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FULFILLMENT.METRICS.M4.VALUE',
        },
      ],
    },
    {
      id: 'logistics',
      number: '03',
      tagKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.TAG',
      titleKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.TITLE',
      metrics: [
        {
          id: 'packing',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M1.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M1.VALUE',
        },
        {
          id: 'container',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M2.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M2.VALUE',
        },
        {
          id: 'shipment-ref',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M3.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M3.VALUE',
        },
        {
          id: 'delivery',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M4.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.LOGISTICS.METRICS.M4.VALUE',
        },
      ],
    },
    {
      id: 'financial',
      number: '04',
      tagKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.TAG',
      titleKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.TITLE',
      metrics: [
        {
          id: 'invoice',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M1.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M1.VALUE',
        },
        {
          id: 'outstanding-ar',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M2.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M2.VALUE',
        },
        {
          id: 'amount-paid',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M3.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M3.VALUE',
        },
        {
          id: 'credit-exposure',
          labelKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M4.LABEL',
          valueKey: 'SALES_MANAGEMENT_2.ONE_SALES_ORDER.CARDS.FINANCIAL.METRICS.M4.VALUE',
        },
      ],
    },
  ];
}
