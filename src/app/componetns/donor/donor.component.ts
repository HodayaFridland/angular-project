import { Component, inject } from '@angular/core';
import { DonorService } from '../../services/donor.service';
import { Donor } from '../../models/donor';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { RippleModule } from 'primeng/ripple';
import { Router } from '@angular/router';
@Component({
  selector: 'app-donor',
  imports: [CommonModule,InputTextModule,ButtonModule,TableModule,FormsModule,DialogModule,RippleModule],
  templateUrl: './donor.component.html',
  styleUrl: './donor.component.scss'
})
export class DonorComponent {
donorSrv=inject(DonorService);
donors:Donor[] = [];
donorDialog: boolean = false;
selectedDonor: Donor = { donorName: '', email: '' };
router = inject(Router)

  ngOnInit() {
    this.getAllDonors();
  }
getAllDonors(name?: string, email?: string, giftName?: string) {
  return this.donorSrv.GetAllDonors(name, email, giftName).subscribe((res: Donor[]) => {
      this.donors = res;
    });
}
getDonorById(donor: any) {
  this.donorSrv.GetDonorById(donor.id).subscribe((res: Donor) => {
    const index = this.donors.findIndex(d => d.id === donor.id);
    if (index !== -1) {
      this.donors[index] = { ...this.donors[index], gifts: res.gifts };
    }
  });
}

createDonor(donor:Donor){
  return this.donorSrv.CreateDonor(donor).subscribe(created => {
    this.getAllDonors();
    this.donorDialog = false;
  });
}
updateDonor(id:number,donor:Donor){
  return this.donorSrv.UpdateDonor(id, donor).subscribe(created => {
    this.getAllDonors();
     this.donorDialog = false;
  });
}
deleteDonor(id:number){
  return this.donorSrv.DeleteDonor(id).subscribe(() => {
    this.getAllDonors();
  });
}
openNew() {
    this.selectedDonor = { donorName: '', email: '' };
    this.donorDialog = true;
  }

  editDonor(donor: Donor) {
    this.selectedDonor = { ...donor };
    this.donorDialog = true;
  }

  saveDonor() {
    if (this.selectedDonor.id) {
      this.updateDonor(this.selectedDonor.id, this.selectedDonor);
    } else {
      this.createDonor(this.selectedDonor);
    }
  }
}



