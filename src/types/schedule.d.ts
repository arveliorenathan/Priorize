export type Schedule = {
  id: number;
  name: string;
  time: string;
  day: Day;
  createdAt: Date;
  updatedAt: Date;
};

export enum Day {
  Monday = "Monday",
  Tuesday = "Tuesday",
  Wednesday = "Wednesday",
  Thursday = "Thursday",
  Friday = "Friday",
  Saturday = "Saturday",
  Sunday = "Sunday",
}
