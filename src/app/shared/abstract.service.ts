import { Injectable } from '@angular/core';
import { Response, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs/Rx';
import { environment } from '../../environments/environment';

import { Model } from './model';
import { ReplaySubject } from 'rxjs/ReplaySubject';

@Injectable()
export abstract class AbstractService<T extends Model> {
  readonly baseUrl: string = environment.apiUrl;
  protected path: string;
  protected requestOptions: Object;
  protected items: T[];
  protected items$: ReplaySubject<T[]> = new ReplaySubject<T[]>(1);

  constructor(
    private http: HttpClient
  ) {
    this.inferPath();
    this.setRequestOptions();
    this.index()
      .take(1).subscribe();
  }

  index(): Observable<HttpResponse<T>> {
    return this.http.get<T[]>(`${this.baseUrl}/${this.path}`, this.requestOptions)
      .do(items => this.items = items)
      .do(this.notify)
      .catch(this.handleError);
  }

  create(model: T): Observable<HttpResponse<T>> {
    return this.http.post<T>(`${this.baseUrl}/${this.path}`, model, this.requestOptions)
      .do(item => this.items.push(item))
      .do(this.notify)
      .catch(this.handleError);
  }

  update(model: T): Observable<HttpResponse<T>> {
    this.updateItem(model);

    return this.http.patch<T>(`${this.baseUrl}/${this.path}/${model.id}`, model, this.requestOptions)
      .do(item => this.updateItem(item))
      .do(this.notify)
      .catch(this.handleError);
  }

  delete(model: T): Observable<HttpResponse<T>> {
    return this.http.delete<T>(`${this.baseUrl}/${this.path}/${model.id}`, this.requestOptions)
      .do(item => this.deleteItem(item))
      .do(this.notify)
      .catch(this.handleError);
  }

  protected notify() {
    this.items$.next(this.items);
  }

  protected updateItem(model: T): boolean {
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].id === model.id) {
        this.items[i] = model;
        return true;
      }
    }

    return false;
  }

  protected deleteItem(model: T): boolean {
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].id === model.id) {
        this.items.splice(i, 1);
        return true;
      }
    }

    return false;
  }

  protected handleError(error) {
    const errMsg = error.message ? error.message : error.toString();
    console.error(errMsg);

    return Observable.throw(errMsg);
  }

  protected setRequestOptions(): Object {
    return {
      observe: 'response'
    };
  }

  protected setPath(path: string) {
    this.path = path;
  }

  private inferPath() {
    const model: Model = new Model() as T;
    this.setPath(model.apiPath);
  }

}
