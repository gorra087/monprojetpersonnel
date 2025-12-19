import { Routes } from '@angular/router';
import { Commande} from './commande/commande';
import{ Affichage} from './affichage/affichage';
import{ Connexion} from './connexion/connexion';

export const routes: Routes = [
  { path:"accueil", component: Affichage},
  {path:'', redirectTo:'accueil', pathMatch:'full'},
 { path:"commandes",  component: Commande},
 {path:'**', component:Connexion}
];