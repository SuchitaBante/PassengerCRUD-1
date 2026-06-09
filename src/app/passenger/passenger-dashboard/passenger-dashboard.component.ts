import { Component, OnInit } from '@angular/core';
import { Ipassenger } from '../model/Ipassenger';
import { PassengerService } from 'src/app/service/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
  
  constructor(private _passengerService:PassengerService){}
  ngOnInit(): void {
    this.getAll()
  }

checkInArr:Ipassenger[]=[];
getAllPassengers:Ipassenger[]=[];

getAll(){
  this._passengerService.fetchAllPassengers().subscribe({
    next:(data)=>{
      this.getAllPassengers=data
    
      this.getCheckInPassenger()
    }
  })
}
getCheckInPassenger(){
  this.checkInArr=this.getAllPassengers.filter(p=>{
    return p.checkedIn
  })
}
getcheckIncount(flag:boolean){
  this.getCheckInPassenger()

}

}
