import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-procurement-subpage-3-subfooter',
  templateUrl: './subfooter.html',
  host: {
    class: 'block w-full',
  },
})
export class ProcurementSubpage3Subfooter {}
