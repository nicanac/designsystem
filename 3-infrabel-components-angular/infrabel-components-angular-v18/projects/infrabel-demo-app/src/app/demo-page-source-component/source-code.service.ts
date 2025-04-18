import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ComponentSourceService {
  private http = inject(HttpClient);

  getSource(filePath: string): Observable<string> {
    return this.http.get(filePath, { responseType: 'text' });
  }
}