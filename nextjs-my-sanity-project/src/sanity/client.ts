import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "hv8h7dt7",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});