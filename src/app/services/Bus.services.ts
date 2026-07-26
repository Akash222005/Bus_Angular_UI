import { Injectable, signal } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { BusMaster } from "../models/Bus";
import { PagedResult } from "../models/page-result";

@Injectable({
  providedIn: 'root'
})
export class BusService {

  private apiUrl = "http://localhost:5269/api/Bus"; 

  buses = signal<BusMaster[]>([]);

  constructor(private http: HttpClient) { }

  getPagedBus(
    busNumber: string,
    busName: string,
    busType: string,
    sourceCity: string,
    destinationCity: string,
    pageNumber: number,
    pageSize: number
  ): Observable<PagedResult<BusMaster>> {

    let params = new HttpParams()
      .set('busNumber', busNumber || '')
      .set('busName', busName || '')
      .set('busType', busType || '')
      .set('sourceCity', sourceCity || '')
      .set('destinationCity', destinationCity || '')
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<PagedResult<BusMaster>>(
      `${this.apiUrl}/GetPaged`,
      { params }
    );
  }

  GetAll(): Observable<BusMaster[]> {
    return this.http.get<BusMaster[]>(`${this.apiUrl}/GetAll`);
  }

  GetById(busId: number): Observable<BusMaster> {
    return this.http.get<BusMaster>(`${this.apiUrl}/GetById/${busId}`);
  }

  Create(request: BusMaster): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}/Create`, request);
  }

  Update(busId: number, request: BusMaster): Observable<boolean> {
    return this.http.put<boolean>(`${this.apiUrl}/Update/${busId}`, request);
  }

  Delete(busId: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/Delete/${busId}`);
  }
}