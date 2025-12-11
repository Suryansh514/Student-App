import { Component, signal } from '@angular/core';
import { JsonGet } from '../services/json.get';// Adjust the import path as necessary
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms'; // Import FormsModule for ngModel binding


@Component({
  selector: 'app-remote-http',
  imports: [MatGridListModule, CommonModule, MatSelectModule, FormsModule],
  templateUrl: './remote-http.html',
  styleUrl: './remote-http.css'
})
export class RemoteHttp {
  constructor(private getDataService: JsonGet) {}
   //baseURL: string = 'https://swapi.dev/api/films/';

  //baseURL temporary:
  baseURL = 'https://www.swapi.tech/api/films/'
  selectedOption:string='1'

  url:string = ''

  jsondata = signal<any>(null)
  swtitle = signal("")
  swdirector = signal("")
  swproducer = signal("")
  swrelease = signal("")
  swcrawl = signal("")

  ngOnInit() {
    // call with default on startup
    this.url = this.baseURL + this.selectedOption

    this.getDataService.getDataFromUrl(this.url).subscribe((data:any) => {
        this.jsondata.set(data);
        console.log(this.jsondata());

        this.swtitle.set(this.jsondata().result.properties.title);
        this.swdirector.set(this.jsondata().result.properties.director);
        this.swproducer.set(this.jsondata().result.properties.producer);
        this.swrelease.set(this.jsondata().result.properties.release_date);
        this.swcrawl.set(this.jsondata().result.properties.opening_crawl);
      }
    )

    
    }
    
    onSelectChange(){
      this.url = this.baseURL + this.selectedOption;
      this.getDataService.getDataFromUrl(this.url).subscribe((data:any) => {
          this.jsondata.set(data);
          console.log(this.jsondata());

          this.swtitle.set(this.jsondata().result.properties.title);
          this.swdirector.set(this.jsondata().result.properties.director);
          this.swproducer.set(this.jsondata().result.properties.producer);
          this.swrelease.set(this.jsondata().result.properties.release_date);
          this.swcrawl.set(this.jsondata().result.properties.opening_crawl);
        }
      )
  }

  //add your event handler here

}
