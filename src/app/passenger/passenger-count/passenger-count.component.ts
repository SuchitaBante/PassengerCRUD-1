import { Component, Input, OnInit } from '@angular/core';
import { Ipassenger } from '../model/Ipassenger';

@Component({
  selector: 'app-passenger-count',
  templateUrl: './passenger-count.component.html',
  styleUrls: ['./passenger-count.component.scss']
})
export class PassengerCountComponent implements OnInit {
  
  constructor(){}
ngOnInit(): void {
  
}
@Input()checkInPassengers!:number
@Input()totalPassengers!:number
}
