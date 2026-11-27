import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { createPatient, Patient } from '../Models/patient';

@Service()
export class PatientService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'https://localhost:7074/api/Patients';

    getPatients(): Observable<Patient[]> {
        return this.http.get<Patient[]>(this.apiUrl);
    }

    createPatients(patient: createPatient): Observable<Patient> {
        return this.http.post<Patient>(this.apiUrl, patient);
    }
}
