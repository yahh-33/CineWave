import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from "./about/about";
import { Contact } from "./contact/contact";
import { Movies } from "./movies/movies";
import { Singlepage } from "./singlepage/singlepage";



export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'about',
        component: About
    }, 
    {
        path: 'contact',
        component:Contact
    },
    {
        path: 'movies',
        component: Movies
    },
    {
        path: 'singlepage/:id',
        component: Singlepage
    }
];
