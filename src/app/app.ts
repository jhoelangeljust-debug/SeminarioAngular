import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title ='MI COLECCIÓN DE FIGURITAS';
  figuritas = [
    {nombre:'Cristiano',favorito:true}, //0
    {nombre:'Messi',favorito:true},      //1
    {nombre:'Pedri',favorito:true},  //2
    {nombre:'Bellingham',favorito:true}    //3
  ];

  nuevaFigurita = ' ';

  agregar()
  {
    if(this.nuevaFigurita.trim())
    {
      //trim devuelve el elemento sin espacios y vacios
      //entonces si es verdad que hay algo aparte de espacios -->
      this.figuritas.push({nombre:this.nuevaFigurita, favorito:false});

      this.nuevaFigurita = '';
    }
  }

  eliminar(indice:number)
  { //splice elimina
    this.figuritas.splice(indice,2);
  }
}
