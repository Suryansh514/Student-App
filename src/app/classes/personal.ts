export class Personal {
  sname: string;
  sid: string;
  slogin: string;
  semail: string;

  constructor(
      sname: string = 'Suryansh Sharma',
      sid: string = '991785770',
      slogin: string = 'sharsury',
      semail: string = 'sharsury@sheridancollege.ca'
  ) {
      this.sname = sname;
      this.sid = sid;
      this.slogin = slogin;
      this.semail = semail;
  }
}