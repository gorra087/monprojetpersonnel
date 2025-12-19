import { Component } from '@angular/core';
import { RouterOutlet} from '@angular/router';
//import { Connexion } from './connexion/connexion';
import { Inscription } from './inscription/inscription';
import { Parent } from './parent/parent';
@Component({
  selector: 'app-root',
  imports:[
    RouterOutlet,
	Inscription,
	Parent,
	],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
