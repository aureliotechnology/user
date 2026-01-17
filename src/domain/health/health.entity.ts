export class Health {
  status: string;
  timestamp: Date;

  constructor(status: string) {
    this.status = status;
    this.timestamp = new Date();
  }
}
