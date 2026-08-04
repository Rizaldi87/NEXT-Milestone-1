import { catalog } from "../data/dummy";

// simulating a delay for fetching data from an API
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchCatalog() {
  await delay(1000);
  return structuredClone(catalog);
}

export async function catalogLoader() {
  return await fetchCatalog();
}
