import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api'; // Conecta con el archivo que creamos antes

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], // Necesario para el *ngIf y *ngFor del HTML
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  selectedFile: File | null = null;
  resultado: any = null;
  imageUrl: string = '';
  graphUrl: string = '';

  // Inyectamos nuestro servicio
  constructor(private api: ApiService) {}

  // Se ejecuta cuando el usuario elige una foto
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.resultado = null; 
  }

  // Se ejecuta al hacer clic en "Clasificar Imagen"
  enviarImagen() {
    if (this.selectedFile) {
      this.api.clasificarImagen(this.selectedFile).subscribe({
        next: (res: any) => {
          this.resultado = res;
          
          // Pedimos la URL base (localhost o Render) al servicio
          const base = this.api.getStaticUrl();
          
          // Construimos las rutas de las imágenes
          this.imageUrl = `${base}/static/uploads/${res.image_name}`;
          this.graphUrl = `${base}/static/uploads/probabilidades.png?t=${new Date().getTime()}`;
        },
        error: (err: any) => {
          console.error("Error del servidor:", err);
          alert("Error al conectar con la Inteligencia Artificial. Revisa que el backend esté corriendo.");
        }
      });
    }
  }
}