import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-inventory-management-4-subfooter',
  templateUrl: './subfooter.html',
  host: {
    class: 'block w-full',
  },
})
export class InventoryManagement4Subfooter {}
