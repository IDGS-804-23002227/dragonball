import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { DragonballService } from '../../services/dragonball.service';
import { Personaje } from '../../models/personaje';

import { NavbarComponent } from '../../components/navbar/navbar';
import { LoadingComponent } from '../../components/loading/loading';
import { ErrorComponent } from '../../components/error/error';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NavbarComponent,
    LoadingComponent,
    ErrorComponent
  ],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class DetalleComponent implements OnInit {

  personaje?: Personaje;

  cargando = true;

  error = "";

  constructor(
    private route: ActivatedRoute,
    private dragonballService: DragonballService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.dragonballService.getPersonaje(id).subscribe({

      next: (respuesta) => {

        this.personaje = respuesta;
        this.cargando = false;
        this.cdr.detectChanges();

      },

      error: (err) => {

        this.error = err;
        this.cargando = false;
        this.cdr.detectChanges();

      }

    });

  }

}