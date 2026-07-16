import { Personaje } from "./personaje";

export interface ApiResponse{

    items:Personaje[];

    meta:{

        totalItems:number;
        itemCount:number;
        itemsPerPage:number;
        totalPages:number;
        currentPage:number;

    }

}