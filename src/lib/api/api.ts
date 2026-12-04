
export const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export const getServices = async (query = "") => {
  const res = await fetch(`${BASE_URL}/services?${query}`);

  return res.json()
};

export const getService = async (id: string) => {
  const res = await fetch(`${BASE_URL}/services/${id}`);

  return res.json()
};
