export abstract class Model {
  protected apiPath: string = this.constructor.name.toLowerCase() + 's';
  id: number = -1;

  abstract clone(): Model;

  getApiPath(): string {
    return this.apiPath;
  }
}
