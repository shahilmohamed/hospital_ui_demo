import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { PatientResponse } from './model/PatientResponse';
import { Patient } from './model/Patient';
import { Appointment } from './model/Appointment';
import { AppointmentResponse } from './model/AppointmentResponse';
import { SearchPatientResponse } from './model/SearchPatientResponse';
import { MedicalHistoryResponse } from './model/MedicalHistoryResponse';
import { PatientHistory } from './model/PatientHistory';
import { Drug } from './model/Drug';
import { DrugsResponse } from './model/DrugsResponse';
import { DoctorResponse } from './model/DoctorResponse';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor(private http: HttpClient) { }

  // private url : string = "http://localhost:8080";
  private url : string = environment.url;

  signup(obj:any)
  {
    return (this.http.post(`${this.url}/auth/signup`,obj));
  }

  login(obj:any)
  {
    return (this.http.post(`${this.url}/auth/login`,obj,{withCredentials: true}));
  }

  logout()
  {
    return (this.http.get(`https://dummyjson.com/c/e1ae-830d-4c8c-9941`));
  }

  addNewPatient(obj: Patient)
  {
    return (this.http.get(`https://dummyjson.com/c/f24a-042b-4f28-bfe1`));
  }

  getAllPatients(): Observable<PatientResponse>
  {
    return (this.http.get<PatientResponse>(`${this.url}/patients/getAllPatient`, {withCredentials: true}));
  }

  getPatientById(id: number): Observable<Patient>
  {
    return (this.http.get<Patient>(`https://dummyjson.com/c/b1f5-167f-484e-a142`));
  }

  addAppointmentSearchPatient(obj: Patient): Observable<SearchPatientResponse>
  {
    return (this.http.get<SearchPatientResponse>(`https://dummyjson.com/c/95de-8f7d-4151-b626`));
  }

  addAppointment(obj: Appointment)
  {
    return (this.http.get<any>(`https://dummyjson.com/c/0c8f-2af9-456a-9905`));
  }

  getAppointment(obj: Appointment): Observable<AppointmentResponse>
  {
    return (this.http.post<AppointmentResponse>(`${this.url}/appointment/getAppointment`, obj, {withCredentials: true}));
  }

  getAppointmentById(app: Appointment): Observable<Appointment>
  {
    return (this.http.post<Appointment>(`${this.url}/appointment/getAppointmentById`, app, {withCredentials: true}));
  }

  getAppointmentPage(obj: any): Observable<AppointmentResponse>
  {
    return (this.http.get<AppointmentResponse>(`https://dummyjson.com/c/7f43-b402-4052-89ce`));
  }

  getConsultedAppointmentsPage(obj: any): Observable<AppointmentResponse>
  {
    return (this.http.get<AppointmentResponse>(`https://dummyjson.com/c/8517-8a93-449e-89bd`));
  }

  getMedicalHistory(obj: Patient): Observable<MedicalHistoryResponse>
  {
    return (this.http.get<MedicalHistoryResponse>(`https://dummyjson.com/c/9005-ce57-417f-8501`));
  }

  getPrescriptionById(obj: PatientHistory)
  {
    return (this.http.get<any>(`https://dummyjson.com/c/0bc4-2d71-45dc-ab16`));
  }

  addDrugs(obj: Drug)
  {
    return (this.http.get(`https://dummyjson.com/c/87df-91ff-4515-8837`));
  }
  getAllDrugs(): Observable<DrugsResponse>
  {
    return (this.http.get<DrugsResponse>(`${this.url}/drugs/getDrugs`, {withCredentials: true}));
  }

  getDrugPage(obj: any)
  {
    return (this.http.get<DrugsResponse>(`https://dummyjson.com/c/4180-69ef-4fcd-a0b5`));
  }

  getSearchDrug(obj: any)
  {
    return (this.http.get<DrugsResponse>(`https://dummyjson.com/c/da64-7c4e-4404-a0af`));
  }

  getDrugById(drug: Drug): Observable<any>
  {
    return (this.http.post(`${this.url}/drugs/getDrugById`, drug, {withCredentials: true}));
  }
  updateDrug(drug: Drug): Observable<any>
  {
    return (this.http.get(`https://dummyjson.com/c/159d-ef5b-4665-99e5`));
  }
  deleteDrug(drug: Drug): Observable<any>
  {
    return (this.http.get(`https://dummyjson.com/c/3512-d9d0-4649-adbb`));
  }

  getPatientPage(obj: any)
  {
    return (this.http.post<PatientResponse>(`${this.url}/patients/getPatientPage`, obj, {withCredentials: true}));
  }

  getDoctorById(id: number): Observable<DoctorResponse>
  {
    return (this.http.get<DoctorResponse>(`${this.url}/doctors/getDoctorById/${id}`, {withCredentials: true}))
  }

  addHistory(obj: any)
  {
    return (this.http.get(`https://dummyjson.com/c/6fd2-2a86-4519-a8ed`));
  }

  getDrugLog(obj: any): Observable<any>
  {
    return (this.http.get(`https://dummyjson.com/c/cc67-c87e-465f-b6d4`));
  }

  getFilteredDrugLog(obj: any): Observable<any>
  {
    return (this.http.post<any>(`${this.url}/drugs/drugLogFilter`, obj, {withCredentials: true}));
  }

}
