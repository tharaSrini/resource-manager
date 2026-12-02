import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Resource } from '../../services/resource';
import { error } from 'console';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-create-resource',
  styleUrl: './create-resource.css',
  templateUrl: './create-resource.html',
})
export class CreateResource {
  private fb = inject(FormBuilder);
  private resourceService = inject(Resource);

  successMsg: string = '';

  resourceForm = this.fb.group({
    name: ['', [
      Validators.required,
      Validators.minLength(3)
    ]],

    email: ['', [
      Validators.required,
      Validators.email
    ]],

    jobRole: ['', [
      Validators.required
    ]],

    capacity: [0, [
      Validators.required,
      Validators.min(0)
    ]]
  });

  //onSubmit
  onSubmit() {
    if (this.resourceForm.invalid) {
      this.resourceForm.markAllAsTouched();
      return;
    }
    const formData = this.resourceForm.getRawValue();
    //this.resourceForm.get('email')?.disable();
    // getRawValue() returns all form control values, including disabled controls, 
    // whereas form.value excludes disabled controls from the returned object.
    console.log('Form Data:', this.resourceForm.value);
    console.log('Form Data:', this.resourceForm.getRawValue());
    //create resource and post it to the api
    this.resourceService.createResource(formData).subscribe({
      next: (response) => {
        this.successMsg = 'Resource created successfully.';
        this.resourceForm.reset({
          name: '',
          email: '',
          jobRole: '',
          capacity: 0
        });
        setTimeout(() => {
          this.successMsg = '';
        }, 3000);

      },
      error: (err) => {
        console.log('Error creating resource!', err);
      }
    });
  }

}
