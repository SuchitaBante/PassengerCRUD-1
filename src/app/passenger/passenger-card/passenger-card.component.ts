import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Ipassenger } from '../model/Ipassenger';
import { Input } from '@angular/core';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PassengerService } from 'src/app/service/passenger.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackBarService } from 'src/app/service/snackBar.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
  @Input() passObj!: Ipassenger;

  isInEditMode: boolean = false;

  @ViewChild('passName') passName!: ElementRef

  constructor(private _snackBar: SnackBarService, private _passenger: PassengerService, private _matDialog: MatDialog) {

  }
  ngOnInit(): void {

  }

  @Output() emitCheckInFlag: EventEmitter<boolean> = new EventEmitter<boolean>()


  onUpdate() {
    let val1: string = this.passName.nativeElement.value;
    if (val1.length > 0) {
      this.passObj.fullname = this.passName.nativeElement.value;
      this._passenger.updatepassengerObj(this.passObj).subscribe({
        next: (data) => {
          this._snackBar.openSnackBar(data.msg);
          this.isInEditMode = false;
        },
        error: (err) => {
          this._snackBar.openSnackBar(err)
        }

      })
    }
  }

  onRemove(removeId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the passenger with id ${removeId}...?`;

    let _matRef = this._matDialog.open(GetConfirmComponent, config);
    _matRef.afterClosed().subscribe((getConfirm) => {
      if (getConfirm) {
        this._passenger.removePassenger(removeId).subscribe({
          next: data => {
            this._snackBar.openSnackBar(data.msg);
            if (this.passObj.checkedIn) {
              this.emitCheckInFlag.emit(true)
            }

          }

        })
      }
    })


  }
}
