import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../shared/material.module';
import { HttpService } from '../http.service';
import { Patient } from '../model/Patient';
import { CookieService } from 'ngx-cookie-service';
import { Doctor } from '../model/Doctor';
import { ToastrService } from 'ngx-toastr';
import { PatientResponse } from '../model/PatientResponse';

@Component({
    selector: 'app-patient-details',
    templateUrl: './patient-details.component.html',
    styleUrls: ['./patient-details.component.css'],
    standalone: false
})
export class PatientDetailsComponent implements OnInit {

  patients: Patient[] = [];
  doctor: Doctor | undefined;
  value = '';
  tempPatients: any[] = [];
  page: number = 1;
  totalPage: number = 0;

  constructor(
    private service: HttpService,
    private cookieService: CookieService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    document.body.className = "bg_background_addNewPatient";
    // this.getAllPatients();
    this.patients = [{
          "id": 1,
          "firstname": "patient1",
          "lastname": "a",
          "address": "bangalore",
          "bloodGroup": "ab+ve",
          "contactNumber": "9876543210",
          "gender": "male",
          "dob": "2001-11-05"
      },
      {
          "id": 2,
          "firstname": "Joanne",
          "lastname": "Charke",
          "address": "San Carlos",
          "bloodGroup": "A-",
          "contactNumber": "2315028914",
          "gender": "Female",
          "dob": "2004-04-27"
      },
      {
          "id": 3,
          "firstname": "Carmelle",
          "lastname": "McKellen",
          "address": "Azurva",
          "bloodGroup": "AB+",
          "contactNumber": "6564669312",
          "gender": "Female",
          "dob": "2019-07-30"
      },
      {
          "id": 4,
          "firstname": "Seward",
          "lastname": "Girth",
          "address": "Saint-Péray",
          "bloodGroup": "O+",
          "contactNumber": "7792184827",
          "gender": "Male",
          "dob": "2003-06-02"
      },
      {
          "id": 5,
          "firstname": "Sherm",
          "lastname": "Seddon",
          "address": "Wushan",
          "bloodGroup": "AB-",
          "contactNumber": "3154374077",
          "gender": "Male",
          "dob": "2011-08-27"
      },
      {
          "id": 6,
          "firstname": "Austine",
          "lastname": "Grishenkov",
          "address": "Vukovije Donje",
          "bloodGroup": "AB-",
          "contactNumber": "7415190030",
          "gender": "Female",
          "dob": "2004-08-23"
      },
      {
          "id": 7,
          "firstname": "Becki",
          "lastname": "Drayton",
          "address": "Paccho",
          "bloodGroup": "A+",
          "contactNumber": "5126026488",
          "gender": "Agender",
          "dob": "2021-08-22"
      },
      {
          "id": 8,
          "firstname": "Addy",
          "lastname": "Boorman",
          "address": "Chicago",
          "bloodGroup": "B-",
          "contactNumber": "7732941777",
          "gender": "Male",
          "dob": "1994-03-05"
      },
      {
          "id": 9,
          "firstname": "Silvia",
          "lastname": "Braune",
          "address": "Bailieborough",
          "bloodGroup": "AB+",
          "contactNumber": "7627875022",
          "gender": "Female",
          "dob": "2006-05-22"
      },
      {
          "id": 10,
          "firstname": "Hanni",
          "lastname": "Welberry",
          "address": "Rudnichnyy",
          "bloodGroup": "AB-",
          "contactNumber": "4466157347",
          "gender": "Female",
          "dob": "2014-07-07"
      },
      {
          "id": 11,
          "firstname": "Gannie",
          "lastname": "Nalder",
          "address": "Plataran",
          "bloodGroup": "A+",
          "contactNumber": "4477757276",
          "gender": "Bigender",
          "dob": "2008-06-08"
      },
      {
          "id": 12,
          "firstname": "Dre",
          "lastname": "Ebbett",
          "address": "Baishi",
          "bloodGroup": "B+",
          "contactNumber": "6321308678",
          "gender": "Female",
          "dob": "2009-09-26"
      },
      {
          "id": 13,
          "firstname": "Grethel",
          "lastname": "Jordon",
          "address": "Perštejn",
          "bloodGroup": "B+",
          "contactNumber": "7245248014",
          "gender": "Female",
          "dob": "2011-12-02"
      },
      {
          "id": 14,
          "firstname": "Debor",
          "lastname": "Waiting",
          "address": "Charleston",
          "bloodGroup": "B-",
          "contactNumber": "3045633801",
          "gender": "Female",
          "dob": "2003-01-16"
      },
      {
          "id": 15,
          "firstname": "Gardy",
          "lastname": "Chessil",
          "address": "Týn nad Vltavou",
          "bloodGroup": "O+",
          "contactNumber": "9447014971",
          "gender": "Male",
          "dob": "2012-08-16"
      },
      {
          "id": 16,
          "firstname": "Clary",
          "lastname": "O'Roan",
          "address": "Mokronog",
          "bloodGroup": "B-",
          "contactNumber": "5319298522",
          "gender": "Female",
          "dob": "2000-09-09"
      },
      {
          "id": 17,
          "firstname": "Abby",
          "lastname": "Mapham",
          "address": "Zaoxi",
          "bloodGroup": "AB-",
          "contactNumber": "6191461995",
          "gender": "Male",
          "dob": "1999-11-17"
      },
      {
          "id": 18,
          "firstname": "Latisha",
          "lastname": "Douglas",
          "address": "Gaozhai",
          "bloodGroup": "A-",
          "contactNumber": "6881452378",
          "gender": "Female",
          "dob": "2015-10-19"
      },
      {
          "id": 19,
          "firstname": "Jeana",
          "lastname": "Brown",
          "address": "Syzran’",
          "bloodGroup": "AB-",
          "contactNumber": "8344706047",
          "gender": "Female",
          "dob": "2000-11-24"
      },
      {
          "id": 20,
          "firstname": "Rea",
          "lastname": "Blackley",
          "address": "Dokuchayevs’k",
          "bloodGroup": "AB+",
          "contactNumber": "3369670424",
          "gender": "Female",
          "dob": "2020-08-25"
      }];
    this.tempPatients = [...this.patients];
    // this.getPatientPage(0, 10, '');
  }


  onClickSearch(value: string): void {
    const query = value.trim().toLowerCase();

    this.tempPatients = this.patients.filter((patient) => {
      return (
        patient.firstname.toLowerCase().includes(query) ||
        patient.contactNumber.includes(query) ||
        patient.id.toString() === query
      );
    });
    if (!query) {
      this.tempPatients = [...this.patients];
      return;
    }

  }

  getAllPatients()
  {
    this.service.getAllPatients()
    .subscribe((response)=>
    {
      if(response.status==403)
      {
        this.toastr.error(response.message, 'Error');
      }
      else if(response.status==204)
      {
        this.toastr.info(response.message, "Info");
      }
      else
      {
        this.patients = response.data;
        this.tempPatients = [...this.patients];
      }
    });
  }

  calculateAge(dob: any) {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  getPatientPage(page: number, size: number, search: string): void {
    const obj = { page, size, search };
    this.service.getPatientPage(obj).subscribe((response: PatientResponse) => {
      if (response.status == 403) {
        this.toastr.error(response.message, 'Error');
      } else if (response.status == 204) {
        this.toastr.info(response.message, 'Info');
      } else {
        this.totalPage = response.totalPage;
        this.patients = response.data;
        this.tempPatients = [...this.patients];
      }
    });
  }

  getPage(pageNumber: number): void {
    this.page = pageNumber;
    this.getPatientPage(pageNumber - 1, 10, this.value);
  }

  getSearchPatient(value: string): void {
    this.value = value;
    this.getPatientPage(0, 10, value);
  }

  ngOnDestroy(): void {
    document.body.className = '';
  }

}
