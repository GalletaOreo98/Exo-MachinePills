import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MyInfoCardComponent } from "./my-info-card/my-info-card.component";

@Component({
  selector: 'app-home',
  imports: [RouterLink, MyInfoCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  isModalOpen = false;
  isPillTaken = false;
  currentime = new Date().getFullYear().toString();

  takeAPill() {
    this.isPillTaken = true;
  }

  //Modal de mi carta de información
  openModal() {
    this.isModalOpen = !this.isModalOpen;
  }

  //Recibe el evento de cierre del modal
  receiveCloseModalEvent($event: boolean) {
    this.isModalOpen = $event;
  }
}
