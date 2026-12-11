export type Category = "Transport" | "Food" | "Energy" | "Shopping";

export interface Activity {
  id: string;
  userId: string;
  date: string;
  activity: string;
  detail: string;
  co2: number;
  category: Category;
  status: "High" | "Low";
}

export interface NewActivity {
  category: Category;
  subCategory: string;
  amount: number;
}
