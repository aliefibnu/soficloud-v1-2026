import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [NgOptimizedImage, TranslatePipe],
  selector: 'app-inventory-management-4-hero',
  templateUrl: './hero.html',
  host: {
    class: 'block w-full',
  },
})
export class InventoryManagement4Hero {}
