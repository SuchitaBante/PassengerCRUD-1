import { Injectable } from "@angular/core";
import { Ipassenger } from "../passenger/model/Ipassenger";
import { Observable, of } from "rxjs";
import { Ires } from "../passenger/model/Ipassenger";

@Injectable({
    providedIn: 'root'
})
export class PassengerService{
    PassArr:Array<Ipassenger> =[
        {
        
      id: 1,
      fullname: 'Stephen',
      checkedIn: true,
      checkInDate: 1490742000000,
      children: null,
    },
    {
      id: 2,
      fullname: 'Rose',
      checkedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chloe', age: 7 },
      ],
    },
    {
      id: 3,
      fullname: 'John Smith',
      checkedIn: true,
      checkInDate: 1491000000000,
      children: null,
    },
    {
      id: 4,
      fullname: 'Priya Sharma',
      checkedIn: true,
      checkInDate: 1491500000000,
      children: [
        { name: 'Aryan', age: 9 },
        { name: 'Sneha', age: 5 },
      ],
    },
    {
      id: 5,
      fullname: 'Carlos Mendes',
      checkedIn: false,
      checkInDate: null,
      children: null,
    }
  ];
fetchAllPassengers():Observable<Ipassenger[]>{
    return of(this.PassArr)

}
updatepassengerObj(updatedObj:Ipassenger):Observable<Ires<Ipassenger>>{
    let GETINDEX= this.PassArr.findIndex((p)=>p.id===updatedObj.id);
    this.PassArr[GETINDEX]=updatedObj;
    return of({
        msg:`The Passenger with id ${updatedObj.id}is updated Successfully`,
        data:updatedObj
    })

}
removePassenger(removeId: number): Observable<Ires<Ipassenger>>{
    let GETINDEX= this.PassArr.findIndex((p)=>p.id===removeId);
    let arr=this.PassArr.splice(GETINDEX,1);
    return of({
        msg: `The passenger with id ${removeId}is Removed Successfully...!`,
        data: arr[0]
    })

}
}