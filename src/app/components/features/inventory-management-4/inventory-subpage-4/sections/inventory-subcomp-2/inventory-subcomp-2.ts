import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface InventoryHealthMetric {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
}

interface InventoryLocationNode {
  readonly id: string;
  readonly labelKey: string;
  readonly gridPosition:
    'top-left' | 'top-center' | 'top-right' | 'bottom-right' | 'bottom-center' | 'bottom-left';
  readonly connector: 'right' | 'down' | 'left' | null;
}

@Component({
  imports: [NgOptimizedImage, TranslatePipe],
  selector: 'app-inventory-subcomp-2',
  templateUrl: './inventory-subcomp-2.html',
  styleUrl: './inventory-subcomp-2.css',
  host: {
    class: 'block w-full',
  },
})
export class InventorySubcomp2 {
  readonly healthMetrics: readonly InventoryHealthMetric[] = [
    {
      id: 'item',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.ITEM.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.ITEM.VALUE',
    },
    {
      id: 'on-hand',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.ON_HAND.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.ON_HAND.VALUE',
    },
    {
      id: 'allocated',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.ALLOCATED.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.ALLOCATED.VALUE',
    },
    {
      id: 'available',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.AVAILABLE.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.AVAILABLE.VALUE',
    },
    {
      id: 'last-movement',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.LAST_MOVEMENT.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.LAST_MOVEMENT.VALUE',
    },
    {
      id: 'reference',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.REFERENCE.LABEL',
      valueKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.METRICS.REFERENCE.VALUE',
    },
  ];

  readonly locationNodes: readonly InventoryLocationNode[] = [
    {
      id: 'batam-main',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.LOCATIONS.BATAM_MAIN',
      gridPosition: 'top-left',
      connector: 'right',
    },
    {
      id: 'zone-a',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.LOCATIONS.ZONE_A',
      gridPosition: 'top-center',
      connector: 'right',
    },
    {
      id: 'rack-r03',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.LOCATIONS.RACK_R03',
      gridPosition: 'top-right',
      connector: 'down',
    },
    {
      id: 'level-02',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.LOCATIONS.LEVEL_02',
      gridPosition: 'bottom-right',
      connector: 'left',
    },
    {
      id: 'column-04',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.LOCATIONS.COLUMN_04',
      gridPosition: 'bottom-center',
      connector: 'left',
    },
    {
      id: 'shelf-s02',
      labelKey: 'INVENTORY_MANAGEMENT_4.INVENTORY_SUBCOMP_2.LOCATIONS.SHELF_S02',
      gridPosition: 'bottom-left',
      connector: null,
    },
  ];
}
