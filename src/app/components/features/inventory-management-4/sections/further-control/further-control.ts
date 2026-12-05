import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface InventoryCapability {
  readonly id: string;
  readonly titleKey: string;
  readonly descriptionKey: string;
  readonly imageSrc: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly illustrationWidth: string;
  readonly offsetX: string;
  readonly offsetY: string;
}

@Component({
  selector: 'app-inventory-management-4-further-control',
  imports: [NgOptimizedImage, TranslatePipe],
  templateUrl: './further-control.html',
  styleUrl: './further-control.css',
  host: {
    class: 'block w-full',
  },
})
export class InventoryManagement4FurtherControl {
  protected readonly capabilities: readonly InventoryCapability[] = [
    {
      id: 'multi-warehouse',
      titleKey: 'MULTI_WAREHOUSE.TITLE',
      descriptionKey: 'MULTI_WAREHOUSE.DESCRIPTION',
      imageSrc: '/images/landing/features/4/multi-warehouse.svg',
      imageWidth: 246,
      imageHeight: 173,
      illustrationWidth: '42cqi',
      offsetX: '0%',
      offsetY: '1%',
    },
    {
      id: 'advanced-bin',
      titleKey: 'ADVANCED_BIN.TITLE',
      descriptionKey: 'ADVANCED_BIN.DESCRIPTION',
      imageSrc: '/images/landing/features/4/advanced-bin.svg',
      imageWidth: 254,
      imageHeight: 200,
      illustrationWidth: '43cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'barcode-driven',
      titleKey: 'BARCODE_DRIVEN.TITLE',
      descriptionKey: 'BARCODE_DRIVEN.DESCRIPTION',
      imageSrc: '/images/landing/features/4/barcode-driven.svg',
      imageWidth: 295,
      imageHeight: 165,
      illustrationWidth: '46cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'serial-number',
      titleKey: 'SERIAL_NUMBER.TITLE',
      descriptionKey: 'SERIAL_NUMBER.DESCRIPTION',
      imageSrc: '/images/landing/features/4/serial-number.svg',
      imageWidth: 312,
      imageHeight: 267,
      illustrationWidth: '48cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'availability',
      titleKey: 'AVAILABILITY.TITLE',
      descriptionKey: 'AVAILABILITY.DESCRIPTION',
      imageSrc: '/images/landing/features/4/inventory-availability.svg',
      imageWidth: 309,
      imageHeight: 258,
      illustrationWidth: '48cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'minimum-stock',
      titleKey: 'MINIMUM_STOCK.TITLE',
      descriptionKey: 'MINIMUM_STOCK.DESCRIPTION',
      imageSrc: '/images/landing/features/4/minimum-stock.svg',
      imageWidth: 228,
      imageHeight: 214,
      illustrationWidth: '37cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'stock-transfer',
      titleKey: 'STOCK_TRANSFER.TITLE',
      descriptionKey: 'STOCK_TRANSFER.DESCRIPTION',
      imageSrc: '/images/landing/features/4/stock-transfer.svg',
      imageWidth: 287,
      imageHeight: 223,
      illustrationWidth: '47cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'cycle-count',
      titleKey: 'CYCLE_COUNT.TITLE',
      descriptionKey: 'CYCLE_COUNT.DESCRIPTION',
      imageSrc: '/images/landing/features/4/cycle-count.svg',
      imageWidth: 251,
      imageHeight: 191,
      illustrationWidth: '42cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'inventory-aging',
      titleKey: 'INVENTORY_AGING.TITLE',
      descriptionKey: 'INVENTORY_AGING.DESCRIPTION',
      imageSrc: '/images/landing/features/4/inventory-aging.svg',
      imageWidth: 194,
      imageHeight: 183,
      illustrationWidth: '36cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
    {
      id: 'end-to-end',
      titleKey: 'END_TO_END.TITLE',
      descriptionKey: 'END_TO_END.DESCRIPTION',
      imageSrc: '/images/landing/features/4/end-to-end.svg',
      imageWidth: 207,
      imageHeight: 217,
      illustrationWidth: '35cqi',
      offsetX: '0%',
      offsetY: '0%',
    },
  ];

  protected translationKey(key: string): string {
    return `INVENTORY_MANAGEMENT_4.FURTHER_CONTROL.CARDS.${key}`;
  }
}
