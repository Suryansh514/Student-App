import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { RemoteHttp } from './remote-http/remote-http';
import { LocalHttp } from './local-http/local-http';  
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, RemoteHttp, LocalHttp, MatTabsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'httpApp';
}