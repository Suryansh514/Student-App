import { Component, signal } from '@angular/core';
import { Personal } from '../classes/personal';
import { CommonModule } from '@angular/common';   
import {FormsModule, ReactiveFormsModule, FormGroup, FormControl} from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatRadioModule} from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { JsonGet } from '../services/json.get';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-local-http',
  imports: [FormsModule, ReactiveFormsModule, MatSelectModule, MatButtonModule, MatInputModule, MatGridListModule, MatRadioModule, MatDatepickerModule, MatNativeDateModule, CommonModule ],
  templateUrl: './local-http.html',
  styleUrl: './local-http.css'
})
export class LocalHttp {
  constructor(private jsonGet:JsonGet) {
    
  }

  jsonData:any
  cdate = new Date()
  url = '/data/formData.json'
  personalData:Personal = new Personal()

  cities:string[] = []
  programs:string[] = []

  defaultCity:string = "Mississauga"
  defaultProgram:string = "CP"

  localHttpForm!: FormGroup; //place before ngOnInit()

  ngOnInit() { 
    this.jsonGet.getDataFromUrl(this.url).subscribe((data:any) => {
      this.jsonData = data;
      this.cities = this.jsonData.cities;
      this.programs = this.jsonData.programs;

      this.localHttpForm.patchValue({
        'city': this.defaultCity,
        'program': this.defaultProgram
      });

      console.log('Data fetched from JSON file:');
      console.log(this.jsonData);
    });
    
    this.localHttpForm = new FormGroup({
      'fullName': new FormControl(this.personalData.sname),
      'id': new FormControl(this.personalData.sid),
      'login': new FormControl(this.personalData.slogin), 
      'email': new FormControl(this.personalData.semail), 
      'city': new FormControl(""), 
      'program': new FormControl(""), 
      'date': new FormControl(this.cdate),
    })
  }

  onSubmit(){

  }

}
