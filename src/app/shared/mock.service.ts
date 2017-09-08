import { Injectable } from '@angular/core';
import { HttpResponse, HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/Rx';

import { AbstractService } from './abstract.service';
import { Model } from '../shared/model';

@Injectable()
export class MockService<T extends Model> extends AbstractService<T> {
  protected mockData: T[] = [];

  constructor(
    mockData: T[],
    protected http: HttpClient
  ) {
    super(http);

    this.mockData = mockData;
  }

  index(): Observable<HttpResponse<T[]>> {
    const response = this.getHttpResponse<T[]>(this.mockData);
    return Observable.of(response)
      .do(res => this.items = res.body)
      .do(() => this.notify());
  }

  create(model: T): Observable<HttpResponse<T>> {
    const response = this.getHttpResponse<T>(model);
    return Observable.of(response)
      .do(res => this.items.push(res.body))
      .do(() => this.notify());
  }

  update(model: T): Observable<HttpResponse<T>> {
    const response = this.getHttpResponse<T>(model);
    return Observable.of(response)
      .do(res => this.updateItem(res.body))
      .do(() => this.notify());
  }

  delete(model: T): Observable<HttpResponse<T>> {
    const response = this.getHttpResponse<T>(model);
    return Observable.of(response)
      .do(res => this.deleteItem(res.body))
      .do(() => this.notify());
  }

  getPath(): string { return ''; }

  protected getHttpResponse<T>(body: T) {
    return new HttpResponse<T>({
      body: body,
      headers: new HttpHeaders(),
      status: 200,
      statusText: 'OK',
      url: ''
    });
  }

}
