import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { BusService } from '../../services/Bus.services';
import { MatSnackBar } from '@angular/material/snack-bar';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogContent,
} from '@angular/material/dialog';

import { BusMaster } from '../../models/Bus';
import { SelectOnFocusDirective } from "../../custom-direcvtives/select-on-focus.directive";

@Component({
  selector: 'app-bus-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule,
    MatIconModule,
    SelectOnFocusDirective,
    MatDialogContent
  ],
  templateUrl: './bus-form.component.html',
  styleUrls: ['./bus-form.component.css']
})
export class BusFormComponent implements OnInit {

  form!: FormGroup;

  isEdit = false;
  id!: number;
  isSubmitted = false;

  busTypes: string[] = [
    'AC',
    'Non-AC',
    'Sleeper',
    'Semi Sleeper'
  ];

  constructor(
    private fb: FormBuilder,
    private service: BusService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<BusFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  get f() {
    return this.form.controls;
  }

  ngOnInit(): void {

    this.form = this.fb.group({

      busNumber: ['', [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(20)
      ]],

      busName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]],

      busType: ['', Validators.required],

      totalSeats: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      sourceCity: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],

      destinationCity: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],

      departureTime: ['', Validators.required],

      fare: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      isActive: [true]
    });

    if (this.data) {
      this.isEdit = true;
      this.id = this.data.busId;
      this.form.patchValue(this.data);
    }
  }

  submit() {

    this.isSubmitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;

    const payload: BusMaster = {

      ...formValue,

      totalSeats: Number(formValue.totalSeats),
      fare: Number(formValue.fare),
      isActive: formValue.isActive === true
    };

    if (this.isEdit) {

      this.service.Update(this.id, payload).subscribe({

        next: () => {
          this.dialogRef.close(true);
        },

        error: () => {
          this.snackBar.open(
            'Error updating bus',
            'Close',
            { duration: 3000 }
          );
        }

      });

    } else {

      this.service.Create(payload).subscribe({

        next: () => {
          this.dialogRef.close(true);
        },

        error: () => {
          this.snackBar.open(
            'Error creating bus',
            'Close',
            { duration: 3000 }
          );
        }

      });

    }

  }

  allowOnlyNumbers(event: KeyboardEvent) {

    const charCode = event.key;

    if (!/^[0-9]$/.test(charCode)) {
      event.preventDefault();
    }

  }

}