import {
  MainApiResponse,
  NavigationApiResponse,
  SliderApiResponse,
} from "@/types/data-types";

const API_BASE_URL = "https://revmo-api.netlify.app";

const REVALIDATE = 3000;

export async function getMainData(): Promise<MainApiResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/main`, {
      next: { revalidate: REVALIDATE, tags: ["main"] },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch main data");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching main data:", error);
    throw error;
  }
}

export async function getSliderData(): Promise<SliderApiResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/slider`, {
      next: { revalidate: REVALIDATE, tags: ["slider"] },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch slider data");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching slider data:", error);
    throw error;
  }
}

export async function getNavigationData(): Promise<NavigationApiResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/navigation`, {
      next: { revalidate: REVALIDATE, tags: ["navigation"] },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch navigation data");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching navigation data:", error);
    throw error;
  }
}
