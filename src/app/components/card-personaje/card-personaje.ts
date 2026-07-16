import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';

import { Personaje } from '../../models/personaje';

@Component({
  selector: 'app-card-personaje',
  standalone: true,
  imports: [RouterLink, SlicePipe],
  templateUrl: './card-personaje.html',
  styleUrl: './card-personaje.css'
})
export class CardPersonajeComponent {

  @Input() personaje!: Personaje;

}