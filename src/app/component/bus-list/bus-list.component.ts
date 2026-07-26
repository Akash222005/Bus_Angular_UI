import { Component, OnInit, signal, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { firstValueFrom } from "rxjs";
import { debounceTime, distinctUntilChanged } from "rxjs/operators";

import { BusService } from "../../services/Bus.services";
import { BusMaster } from "../../models/Bus";

import { MatTableModule, MatTableDataSource } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatSort, MatSortModule } from "@angular/material/sort";

import { ConfirmDialogComponent } from "../../shared/confirm-dialog.component";
import { BusFormComponent } from "../bus-form/bus-form.component";
import { PagedResult } from "../../models/page-result";

@Component({
  selector: "app-bus-list",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: "./bus-list.component.html",
  styleUrls: ["./bus-list.component.css"]
})
export class BusListComponent implements OnInit {

  buses = signal<BusMaster[]>([]);

  dataSource!: MatTableDataSource<BusMaster>;

  displayedColumns: string[] = [
    "busNumber",
    "busName",
    "busType",
    "totalSeats",
    "sourceCity",
    "destinationCity",
    "departureTime",
    "fare",
    "isActive",
    "actions"
  ];

  isLoading = false;

  filterForm!: FormGroup;

  pageSize = 10;
  pageIndex = 0;
  totalRecords = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: BusService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initFilterForm();
    this.loadBuses();
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      busNumber: [""],
      busName: [""],
      busType: [""],
      sourceCity: [""],
      destinationCity: [""]
    });

    this.filterForm.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe(() => {
        this.pageIndex = 0;
        this.loadBuses();
      });
  }

  clearFilters() {
    this.filterForm.reset({
      busNumber: "",
      busName: "",
      busType: "",
      sourceCity: "",
      destinationCity: ""
    });

    this.pageIndex = 0;
    this.loadBuses();
  }

  onPageChange(event: any) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadBuses();
  }

  async loadBuses() {

    this.isLoading = true;

    try {

      const filter = this.filterForm.value || {};

      const res: PagedResult<BusMaster> = await firstValueFrom(
        this.service.getPagedBus(
          filter.busNumber,
          filter.busName,
          filter.busType,
          filter.sourceCity,
          filter.destinationCity,
          this.pageIndex + 1,
          this.pageSize
        )
      );

      this.buses.set(res?.data ?? []);

      this.totalRecords = res.totalRecords;

      this.dataSource = new MatTableDataSource(res?.data ?? []);

      setTimeout(() => {
        this.dataSource.sort = this.sort;
      });

    } catch {

      this.snackBar.open(
        "Bus Loading Error",
        "Close",
        {
          duration: 3000
        }
      );

    } finally {

      this.isLoading = false;

    }

  }

  async delete(id: number, name: string) {

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: "350px",
      data: { name }
    });

    const result = await firstValueFrom(dialogRef.afterClosed());

    if (!result) return;

    try {

      await firstValueFrom(this.service.Delete(id));

      this.snackBar.open(
        "Bus deleted successfully",
        "Close",
        {
          duration: 3000
        }
      );

      await this.loadBuses();

      this.clearFilters();

    } catch {

      this.snackBar.open(
        "Bus delete error",
        "Close",
        {
          duration: 3000
        }
      );

    }

  }

  openAddDialog() {

    const dialogRef = this.dialog.open(BusFormComponent, {

      width: "900px",
      maxHeight: "90vh",
      panelClass: "custom-dialog",
      autoFocus: false,
      data: null

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.snackBar.open(
          "Bus created successfully",
          "Close",
          {
            duration: 3000
          }
        );

        this.loadBuses();

      }

    });

  }

  openEditDialog(bus: any) {

    const dialogRef = this.dialog.open(BusFormComponent, {

      width: "900px",
      maxHeight: "90vh",
      panelClass: "custom-dialog",
      autoFocus: false,
      data: bus

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result === true) {

        this.snackBar.open(
          "Bus updated successfully",
          "Close",
          {
            duration: 3000
          }
        );

        this.loadBuses();

      }

    });

  }

}