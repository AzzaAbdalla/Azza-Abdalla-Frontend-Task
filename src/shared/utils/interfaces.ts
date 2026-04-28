export enum STATUS {
  ALL = "All",
  NEW = "New",
  PICKING = "Picking",
  DELIVERING = "Delivering",
  DELIVERED = "Delivered",
}

export interface Order {
  id: number;
  customerName: string;
  status: STATUS;
  items: string[];
  createdAt: string;
}

export enum MODE {
  LIGHT = "Light Mode",
  DARK = "Dark Mode",
}

export enum DATE {
  LATEST = "Latest",
  OLDEST = "Oldest",
}