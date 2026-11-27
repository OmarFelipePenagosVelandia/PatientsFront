import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', redirectTo: 'patients', pathMatch: 'full'},
    {path: 'patients', loadComponent: () => import('./components/patientForm/patient-form/patient-form').then(m => m.PatientForm)},
    {path: '**', redirectTo: 'patients'}
];
