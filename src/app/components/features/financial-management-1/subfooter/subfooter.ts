import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-subfooter',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './subfooter.html',
  host: {
    class: 'block w-full',
  },
})
export class Subfooter {}
