import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { FrontNavBar } from "../../components/nav-bar/front-navbar";

@Component({
  selector: 'app-store-front-layout',
  imports: [RouterOutlet,FrontNavBar],
  templateUrl: './store-front-layout.html',
})
export class StoreFrontLayout { }
