import { Component, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './account.html',
  styleUrls: ['./account.css']
})
export class Account {
  readonly auth = inject(AuthService);
}
