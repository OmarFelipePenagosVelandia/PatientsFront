import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientService } from '../../../services/patient';
import { Patient } from '../../../Models/patient';
import Swal from 'sweetalert2';
import { HttpErrorResponse } from '@angular/common/http';

type FieldName = 'firstName' | 'lastName' | 'documentType' | 'documentNumber' | 'birthDate' | 'email';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-patient-form',
  styleUrl: './patient-form.css',
  templateUrl: './patient-form.html',
})
export class PatientForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly patientService = inject(PatientService);

  readonly documentTypes = [
    { value: 'CC', label: 'Cédula de ciudadanía' },
    { value: 'CE', label: 'Cédula de extranjería' },
    { value: 'TI', label: 'Tarjeta de identidad' },
  ];

  //Formulario para crear un paciente
  readonly createPatientForm = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    documentType: ['', Validators.required],
    documentNumber: ['', [Validators.required, Validators.minLength(5)]],
    birthDate: ['', Validators.required],
    email: ['', Validators.email],
  });

  //valores reactivos 
  readonly patients = signal<Patient[]>([]);
  readonly isLoading = signal(false);
  readonly saving = signal(false);

  ngOnInit(): void {
    //cargar información al iniciar si hay
    if(this.patients().length !== 0) {
      this.loadPatients();
    }
  }

  //traer información de pacientes y mostrarlos
  loadPatients(): void {
    this.isLoading.set(true);
    this.patientService.getPatients().subscribe({
      next: (data) => {
        this.patients.set(data);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
        Swal.fire({
          icon: 'error',
          title: 'No se pudo cargar el listado',
          html: 'Ocurrió un error inesperado. Por favor, inténtelo de nuevo',
        });
      }
    });
  }

  isInvalid(field: FieldName): boolean {
    const control = this.createPatientForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  onSubmit(): void {
    if (this.createPatientForm.invalid) {
      this.createPatientForm.markAllAsTouched();
      return;
    }

    const value = this.createPatientForm.getRawValue();
    this.saving.set(true);

    this.patientService.createPatients({ ...value, email: value.email.trim() || null }).subscribe({
      next: (created) => {
        this.saving.set(false);
        Swal.fire({
          icon: 'success',
          title: 'El paciente ha sido creado correctamente',
          text: `Paciente ${created.firstName} ${created.lastName} ha sido creado correctamente.`,
        });
        this.loadPatients();
        this.createPatientForm.reset();
      },
      error: (error: HttpErrorResponse) => {
        console.log(error.error)
        this.saving.set(false);
        Swal.fire({
          icon: 'error',
          title: 'Error al crear el paciente',
          html: `Ocurrió un error inesperado${error.error ? `: ${error.error}` : ''}. Por favor, inténtelo de nuevo`,
        });
      }
    });
  }

  documentTypeLabel(value: string): string {
    return this.documentTypes.find(d => d.value === value)?.label ?? value;
  }
}