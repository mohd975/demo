import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(private httpClient: HttpClient) { }

  // apiUrl = EnvironmentInjector.apiUrl;

  // addUser(data: any) {
  //   return this.httpClient.post(this.apiUrl + '/addUsers', data, {
  //     headers: new HttpHeaders().set('Content-Type', "application/json")
  //   })
  // }
}
