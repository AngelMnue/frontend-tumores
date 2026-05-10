import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http'; // Añadir esto

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient()] // Añadir esto aquí
};