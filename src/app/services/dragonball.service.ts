import { Injectable, inject } from '@angular/core';

import { HttpClient, HttpErrorResponse } from '@angular/common/http';

import { Observable, catchError, map, throwError } from 'rxjs';

import { ApiResponse } from '../models/api-response';
import { Personaje } from '../models/personaje';

@Injectable({
  providedIn: 'root'
})
export class DragonballService {

  private apiUrl = 'https://dragonball-api.com/api';

  private http = inject(HttpClient);

  constructor() { }

  getPersonajes(page:number=1,name:string=""):Observable<ApiResponse>{

    if(name!=""){
      const searchUrl = `${this.apiUrl}/characters?name=${name}`;
      return this.http.get<Personaje[]>(searchUrl)
        .pipe(
          map(items => {
            return {
              items: items,
              meta: {
                totalItems: items.length,
                itemCount: items.length,
                itemsPerPage: items.length,
                totalPages: 1,
                currentPage: 1
              }
            };
          }),
          catchError(err => {
            return this.manejarError(err);
          })
        );

    }

    const listUrl = `${this.apiUrl}/characters?page=${page}`;
    return this.http.get<ApiResponse>(listUrl)
      .pipe(
        catchError(err => {
          return this.manejarError(err);
        })
      );

  }

  getPersonaje(id:number):Observable<Personaje>{

    return this.http.get<Personaje>(`${this.apiUrl}/characters/${id}`)
      .pipe(
        catchError(this.manejarError)
      );

  }

  private manejarError(error:HttpErrorResponse){

    let mensaje="Ocurrió un error.";

    if(error.status===0){

      mensaje="No fue posible conectarse.";

    }

    else if(error.status===404){

      mensaje="No se encontró el personaje.";

    }

    else if(error.status>=500){

      mensaje="Servidor no disponible.";

    }

    return throwError(()=>mensaje);

  }

}