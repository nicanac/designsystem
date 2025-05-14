import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SourceCodeService {
  private http = inject(HttpClient);

  getSource(fileName: string): Observable<string> {
    return this.http.get('assets/components/' + fileName, {
      responseType: 'text',
    });
  }
}
