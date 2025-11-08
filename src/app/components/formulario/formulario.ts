import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {provideNativeDateAdapter} from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-formulario',
  providers: [provideNativeDateAdapter()],
  imports: [ReactiveFormsModule,MatFormFieldModule, MatInputModule,
     MatSelectModule, MatDatepickerModule, MatCheckboxModule, MatIconModule,MatButtonModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  formulario:FormGroup;
  mostrarErrores = false;
  mensajeExito = false;

  constructor(private fb:FormBuilder){
    this.formulario = this.fb.group({
      nombre: ['',[Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      tipoInvitado: ['', Validators.required],
      disfraz:['',[Validators.required]],
      fechaLlegada:['',[Validators.required],],
      aceptaReglas: [false, [Validators.requiredTrue]]
    });
  }

  enviar(){
    
    if(this.formulario.invalid){
      this.mostrarErrores = true;
      console.log("El formulario contiene errores");
    }else{
      this.mensajeExito =true ;
      console.log(this.formulario.value);
 
    }
    
  }
    resetear(){  
      
      this.mensajeExito =false;
      this.formulario.reset({
        nombre:'',
        email:'',
        tipoInvitado:'',
        disfraz:'',
        fechaLlegada:'',
        aceptaReglas: false,
      });
        setTimeout(() => {
          this.mostrarErrores = false;
        });

  }
}
