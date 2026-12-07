import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface ManufacturingCapabilityItem {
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
  selector: 'app-manufacturing-comp-2',
  styleUrl: './manufacturing-comp-2.css',
  templateUrl: './manufacturing-comp-2.html',
  host: {
    class: 'block w-full',
  },
})
export class ManufacturingComp2 {
  protected readonly capabilities: readonly ManufacturingCapabilityItem[] = [
    {
      id: 'bom-routing',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.BOM_ROUTING.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.BOM_ROUTING.DESCRIPTION',
      imageSrc: '/images/landing/features/5/bom-and-routing.svg',
      imageWidth: 268,
      imageHeight: 269,
      illustrationWidthCqi: '41cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'version-material',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.VERSION_MATERIAL.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.VERSION_MATERIAL.DESCRIPTION',
      imageSrc: '/images/landing/features/5/version-and-material.svg',
      imageWidth: 252,
      imageHeight: 253,
      illustrationWidthCqi: '38cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'so-unplanned',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.SO_UNPLANNED.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.SO_UNPLANNED.DESCRIPTION',
      imageSrc: '/images/landing/features/5/SO-unplanned.svg',
      imageWidth: 220,
      imageHeight: 245,
      illustrationWidthCqi: '34cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'machine-capacity',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.MACHINE_CAPACITY.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.MACHINE_CAPACITY.DESCRIPTION',
      imageSrc: '/images/landing/features/5/machine-capacity.svg',
      imageWidth: 310,
      imageHeight: 222,
      illustrationWidthCqi: '50cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'instant-material',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.INSTANT_MATERIAL.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.INSTANT_MATERIAL.DESCRIPTION',
      imageSrc: '/images/landing/features/5/instant-material.svg',
      imageWidth: 249,
      imageHeight: 217,
      illustrationWidthCqi: '40cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'material-booking',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.MATERIAL_BOOKING.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.MATERIAL_BOOKING.DESCRIPTION',
      imageSrc: '/images/landing/features/5/material-booking.svg',
      imageWidth: 283,
      imageHeight: 178,
      illustrationWidthCqi: '43cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'manufacturing-order',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.MANUFACTURING_ORDER.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.MANUFACTURING_ORDER.DESCRIPTION',
      imageSrc: '/images/landing/features/5/manufacturing-order.svg',
      imageWidth: 258,
      imageHeight: 217,
      illustrationWidthCqi: '40cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'shop-floor',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.SHOP_FLOOR.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.SHOP_FLOOR.DESCRIPTION',
      imageSrc: '/images/landing/features/5/shop-floor.svg',
      imageWidth: 290,
      imageHeight: 254,
      illustrationWidthCqi: '43cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'quality-loss',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.QUALITY_LOSS.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.QUALITY_LOSS.DESCRIPTION',
      imageSrc: '/images/landing/features/5/quality-production-loss.svg',
      imageWidth: 280,
      imageHeight: 219,
      illustrationWidthCqi: '44cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'lot-traceability',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.LOT_TRACEABILITY.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.LOT_TRACEABILITY.DESCRIPTION',
      imageSrc: '/images/landing/features/5/lot-and-production.svg',
      imageWidth: 320,
      imageHeight: 148,
      illustrationWidthCqi: '49cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'standard-cost',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.STANDARD_COST.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.STANDARD_COST.DESCRIPTION',
      imageSrc: '/images/landing/features/5/standard-cost.svg',
      imageWidth: 283,
      imageHeight: 234,
      illustrationWidthCqi: '39cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'actual-cost',
      titleKey: 'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.ACTUAL_COST.TITLE',
      descriptionKey:
        'MANUFACTURING_CONTROL_5.MANUFACTURING_COMP_2.CARDS.ACTUAL_COST.DESCRIPTION',
      imageSrc: '/images/landing/features/5/actual-cost.svg',
      imageWidth: 281,
      imageHeight: 177,
      illustrationWidthCqi: '44cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
  ];
}
