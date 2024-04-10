import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExampleWrappedInputComponent } from '../example-wrapped-input/example-wrapped-input.component';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'cva-reactive-form',
  standalone: true,
  imports: [
    ExampleWrappedInputComponent,
    ReactiveFormsModule,
    InputTextModule
  ],
  templateUrl: './cva-reactive-form.component.html',
  styleUrl: './cva-reactive-form.component.scss'
})
export class CvaReactiveFormComponent {
  form1 = this.formBuilder.group({
    field1: ['', Validators.required],
  });

  parentForm1 = this.formBuilder.group({
    field1: [this.form1.get('field1').value, Validators.required],
  });

  constructor(private formBuilder: FormBuilder){
    this.form1.get('field1').valueChanges.subscribe(value =>{
      const parentField = this.parentForm1.get('field1');
      if(value !== parentField.value){
        parentField.setValue(value);
      }
    });

    this.parentForm1.get('field1').valueChanges.subscribe(value =>{
      const field = this.form1.get('field1');
      if(value !== field.value){
        field.setValue(value);
      }
    });
  }
}
