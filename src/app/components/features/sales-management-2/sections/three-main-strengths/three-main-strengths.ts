import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface CostingStep {
  readonly id: string;
  readonly titleKey: string;
  readonly subtitleKey: string;
  readonly iconSrc: string;
  readonly iconWidth: number;
  readonly iconHeight: number;
  readonly indent: 'start' | 'end';
  readonly connector: 'right-down' | 'left-down' | null;
}

export interface FulfillmentStage {
  readonly id: string;
  readonly titleKey: string;
  readonly subtitleKey: string;
  readonly iconSrc: string;
  readonly iconWidth: number;
  readonly iconHeight: number;
}

export interface OrderStatusRow {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
}

@Component({
  imports: [NgOptimizedImage, TranslatePipe],
  selector: 'app-three-main-strengths',
  styleUrl: './three-main-strengths.css',
  templateUrl: './three-main-strengths.html',
})
export class ThreeMainStrengths {
  protected readonly ribbonBackground =
    'linear-gradient(108.08deg, #D7E4FA 12.76%, #EBF2FD 69.26%, rgba(169, 196, 241, 0.4) 111.44%)';

  protected readonly stepIconBackground =
    'radial-gradient(64.37% 118.95% at 50.57% 50%, #C3D7F7 0%, #EBF2FD 65.38%)';

  protected readonly pipelineBarGradient =
    'linear-gradient(90deg, #1E37E1 0%, #1C7DD8 69.97%, #6694EB 100%)';

  protected readonly statusPillGradient =
    'linear-gradient(90deg, #0A7B7D 0%, #0E9395 100%)';

  protected readonly completionPercent = 67;

  protected readonly costingSteps: readonly CostingStep[] = [
    {
      id: 'inquiry',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.INQUIRY.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.INQUIRY.SUBTITLE',
      iconSrc: '/images/landing/features/2/smart-sales/inquiry.svg',
      iconWidth: 24,
      iconHeight: 28,
      indent: 'start',
      connector: 'right-down',
    },
    {
      id: 'bom-routing',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.BOM_ROUTING.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.BOM_ROUTING.SUBTITLE',
      iconSrc: '/images/landing/features/2/smart-sales/bom.svg',
      iconWidth: 27,
      iconHeight: 25,
      indent: 'end',
      connector: 'left-down',
    },
    {
      id: 'estimated-cogs',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.ESTIMATED_COGS.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.ESTIMATED_COGS.SUBTITLE',
      iconSrc: '/images/landing/features/2/smart-sales/estimated.svg',
      iconWidth: 26,
      iconHeight: 28,
      indent: 'start',
      connector: 'right-down',
    },
    {
      id: 'selling-price',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.SELLING_PRICE.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.SELLING_PRICE.SUBTITLE',
      iconSrc: '/images/landing/features/2/smart-sales/selling-price.svg',
      iconWidth: 27,
      iconHeight: 27,
      indent: 'end',
      connector: 'left-down',
    },
    {
      id: 'quotation',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.QUOTATION.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.COSTING.STEPS.QUOTATION.SUBTITLE',
      iconSrc: '/images/landing/features/2/smart-sales/quotation.svg',
      iconWidth: 23,
      iconHeight: 28,
      indent: 'start',
      connector: null,
    },
  ];

  protected readonly fulfillmentStages: readonly FulfillmentStage[] = [
    {
      id: 'sales-order',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.SALES_ORDER.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.SALES_ORDER.SUBTITLE',
      iconSrc: '/images/landing/features/2/sales-driven/sales-order.svg',
      iconWidth: 53,
      iconHeight: 47,
    },
    {
      id: 'fg-available',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.FG_AVAILABLE.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.FG_AVAILABLE.SUBTITLE',
      iconSrc: '/images/landing/features/2/sales-driven/fg.svg',
      iconWidth: 51,
      iconHeight: 49,
    },
    {
      id: 'reserve-fg',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.RESERVE_FG.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.RESERVE_FG.SUBTITLE',
      iconSrc: '/images/landing/features/2/sales-driven/reserve.svg',
      iconWidth: 51,
      iconHeight: 48,
    },
    {
      id: 'so-unplanned',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.SO_UNPLANNED.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.SO_UNPLANNED.SUBTITLE',
      iconSrc: '/images/landing/features/2/sales-driven/so.svg',
      iconWidth: 49,
      iconHeight: 49,
    },
    {
      id: 'production',
      titleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.PRODUCTION.TITLE',
      subtitleKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.FULFILLMENT.STAGES.PRODUCTION.SUBTITLE',
      iconSrc: '/images/landing/features/2/sales-driven/production.svg',
      iconWidth: 48,
      iconHeight: 48,
    },
  ];

  protected readonly orderStatusRows: readonly OrderStatusRow[] = [
    {
      id: 'order',
      labelKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.VISIBILITY.ROWS.ORDER.LABEL',
      valueKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.VISIBILITY.ROWS.ORDER.VALUE',
    },
    {
      id: 'fulfillment',
      labelKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.VISIBILITY.ROWS.FULFILLMENT.LABEL',
      valueKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.VISIBILITY.ROWS.FULFILLMENT.VALUE',
    },
    {
      id: 'financial',
      labelKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.VISIBILITY.ROWS.FINANCIAL.LABEL',
      valueKey: 'SALES_MANAGEMENT_2.THREE_MAIN_STRENGTHS.VISIBILITY.ROWS.FINANCIAL.VALUE',
    },
  ];
}
