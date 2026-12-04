import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-procurement-subfooter',
  templateUrl: './subfooter.html',
  host: {
    class: 'block w-full',
  },
})
export class ProcurementSubfooter {}
