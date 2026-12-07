import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-manufacturing-control-5-subfooter',
  templateUrl: './subfooter.html',
  host: {
    class: 'block w-full',
  },
})
export class ManufacturingControl5Subfooter {}
