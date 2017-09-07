export abstract class Model {
  protected apiPath: string = this.constructor.name.toLowerCase() + 's';
  id: number = -1;

  constructor() { }

  getApiPath(): string {
    return this.apiPath;
  }
}
