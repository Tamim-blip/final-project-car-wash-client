export const BRANCHES = [
  "Dhaka",
  "Chittagong",
  "Khulna",
  "Sylhet",
] as const;

export type Branch = (typeof BRANCHES)[number];

/** The fields a user fills in when creating a service. */
export type CreateServiceInput = {
  name: string;
  branch: Branch;
  image: string | null;
  description: string;
  price: number;
  duration: number;
  keyFeatures: string[];
  slots: string[];
  createdBy: string | undefined
};

/** A service as it is stored in the database. */
export type Service = CreateServiceInput & {
  _id: string;
  createdAt?: string;
  updatedAt?: string;
};
