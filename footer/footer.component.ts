import { Component } from '@angular/core';
import { MyModalComponent } from '../my-modal/my-modal.component';

@Component({
  selector: 'app-footer',
  imports: [
    MyModalComponent
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

}
