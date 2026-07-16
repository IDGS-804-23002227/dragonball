import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

import { DragonballService } from '../../services/dragonball.service';
import { Personaje } from '../../models/personaje';

import { NavbarComponent } from '../../components/navbar/navbar';
import { CardPersonajeComponent } from '../../components/card-personaje/card-personaje';

import { LoadingComponent } from '../../components/loading/loading';
import { ErrorComponent } from '../../components/error/error';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    CardPersonajeComponent,
    LoadingComponent,
    ErrorComponent
  ],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent implements OnInit {

  personajes: Personaje[] = [];

  pagina = 1;

  totalPaginas = 1;

  busqueda = "";

  cargando = false;

  error = "";

  private busquedaSubject = new Subject<string>();

  constructor(
    private dragonballService: DragonballService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {

    this.busquedaSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(valor => {
      this.busqueda = valor;
      this.pagina = 1;
      this.obtenerPersonajes();
    });

    this.obtenerPersonajes();

  }

  obtenerPersonajes() {

    this.cargando = true;

    this.error = "";

    this.dragonballService
      .getPersonajes(this.pagina, this.busqueda)
      .subscribe({

        next: (respuesta) => {
          this.personajes = respuesta.items;

          this.totalPaginas = respuesta.meta.totalPages;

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

  buscar() {

    this.busquedaSubject.next(this.busqueda);

  }

  siguientePagina() {

    if (this.pagina < this.totalPaginas) {

      this.pagina++;

      this.obtenerPersonajes();

    }

  }

  anteriorPagina() {

    if (this.pagina > 1) {

      this.pagina--;

      this.obtenerPersonajes();

    }

  }

}