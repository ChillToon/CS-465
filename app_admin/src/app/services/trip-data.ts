import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';

@Injectable({
  providedIn: 'root',
})


export class TripData {

  constructor(private http: HttpClient,
  @Inject (BROWSER_STORAGE) private storage: Storage
  )  { }
  baseurl = 'http://localhost:3000/api';

  getTrips() : Observable<Trip[]> {
    return this.http.get<Trip[]>(this.baseurl);
  }

  addTrip(formData: Trip) : Observable<Trip> {
    return this.http.post<Trip>(this.baseurl, formData);
  }

  getTripByCode(tripCode: string) : Observable<Trip> {
    // console.log(`Getting trip with code: ${tripCode}`);
    return this.http.get<Trip>(`${this.baseurl}/${tripCode}`);
  }

  updateTrip(formData: Trip) : Observable<Trip> {
    // console.log(`Updating trip with code: ${tripCode}`);
    return this.http.put<Trip>(this.baseurl + '/' + formData.code, formData);
  }

  // Call to our /login endpoint, returns JWT 
  login(user: User, passwd: string) : Observable<AuthResponse> { 
    // console.log('Inside TripDataService::login'); 
    return this.handleAuthAPICall('login', user, passwd); 
  } 
 
  // Call to our /register endpoint, creates user and returns JWT 
  register(user: User, passwd: string) : Observable<AuthResponse> { 
    // console.log('Inside TripDataService::register'); 
    return this.handleAuthAPICall('register', user, passwd); 
  } 
 
  // helper method to process both login and register methods 
  handleAuthAPICall(endpoint: string, user: User, passwd: string) : 
Observable<AuthResponse> { 
    // console.log('Inside TripDataService::handleAuthAPICall'); 
    let formData = { 
      name: user.name, 
      email: user.email, 
      password: passwd 
    }; 
 
    return this.http.post<AuthResponse>(this.baseurl + '/' + endpoint, 
formData); 
  }
}
