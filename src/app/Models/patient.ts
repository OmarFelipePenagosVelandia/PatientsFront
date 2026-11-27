export interface Patient{
    id: number;
    firstName: string;
    lastName: string;
    documentType: string;
    documentNumber: string;
    birthDate: string;
    email: string | null; 
}

export type createPatient = Omit<Patient, 'id'>;