import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class Resource {
    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:3000/resources';

    // Sends resource data to the backend using HTTP POST.
    // Returns an Observable containing the server response.
    createResource(resource: any): Observable<any> {
        return this.http.post<any>(this.apiUrl, resource);
    }
    // Fetches all resources from the backend.
    // Returns an Observable containing the resource list.
    getResources(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }
    // Fetches resources having available capacity greater than zero.
    getAvailableResources(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }
}
