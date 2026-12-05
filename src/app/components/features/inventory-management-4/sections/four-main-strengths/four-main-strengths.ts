import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface StockMetric {
  readonly id: string;
  readonly labelKey: string;
  readonly valueKey: string;
}

interface WarehouseLocation {
  readonly id: string;
  readonly titleKey: string;
  readonly valueKey: string;
}

@Component({
  imports: [TranslatePipe],
  selector: 'app-inventory-management-4-four-main-strengths',
  templateUrl: './four-main-strengths.html',
  styleUrl: './four-main-strengths.css',
  host: {
    class: 'block w-full',
  },
})
export class InventoryManagement4FourMainStrengths {
  protected readonly stockMetrics: readonly StockMetric[] = [
    { id: 'on-hand', labelKey: 'ON_HAND', valueKey: 'ON_HAND_VALUE' },
    { id: 'available', labelKey: 'AVAILABLE', valueKey: 'AVAILABLE_VALUE' },
    { id: 'allocated', labelKey: 'ALLOCATED', valueKey: 'ALLOCATED_VALUE' },
    { id: 'incoming', labelKey: 'INCOMING', valueKey: 'INCOMING_VALUE' },
  ];

  protected readonly locations: readonly WarehouseLocation[] = [
    { id: 'warehouse', titleKey: 'WAREHOUSE', valueKey: 'WAREHOUSE_VALUE' },
    { id: 'rack', titleKey: 'RACK', valueKey: 'RACK_VALUE' },
    { id: 'level', titleKey: 'LEVEL', valueKey: 'LEVEL_VALUE' },
    { id: 'column', titleKey: 'COLUMN', valueKey: 'COLUMN_VALUE' },
    { id: 'shelf-bin', titleKey: 'SHELF_BIN', valueKey: 'SHELF_BIN_VALUE' },
  ];
}
