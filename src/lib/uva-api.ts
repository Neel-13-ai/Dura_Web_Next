export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://api-prod.uvadrivingcourse.com";

export interface GalleryItem {
  galleryId: number;
  title: string | null;
  description: string | null;
  imageFileName: string | null;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
}

export interface StudentItem {
  studentId: number;
  studentName: string;
  description: string | null;
  photoFileName: string | null;
  photoUrl: string | null;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string | null;
}

export interface PricingItem {
  pricingId: number;
  courseName: string;
  pricePerHour: number;
  currencySymbol: string;
  isActive: boolean;
  updatedAt: string | null;
  happyCustomers?: number;
  yearsofExperience?: number;
  passingRate?: number;
  totalTraingHours?: number;
}

export interface SiteStats {
  happyCustomers: number;
  yearsOfExperience: number;
  passingRate: number;
  totalTrainingHours: number;
}

export function getSiteStats(pricingList: PricingItem[]): SiteStats {
  const pickPositive = (selector: (item: PricingItem) => number | undefined, fallback: number): number => {
    const primaryVal = pricingList[0] ? selector(pricingList[0]) : undefined;
    if (typeof primaryVal === "number" && primaryVal > 0) return primaryVal;
    const activeMatch = pricingList.find((item) => {
      const val = selector(item);
      return typeof val === "number" && val > 0;
    });
    const matchedVal = activeMatch ? selector(activeMatch) : undefined;
    return typeof matchedVal === "number" && matchedVal > 0 ? matchedVal : fallback;
  };

  return {
    happyCustomers: pickPositive((p) => p.happyCustomers, 100),
    yearsOfExperience: pickPositive((p) => p.yearsofExperience, 5),
    passingRate: pickPositive((p) => p.passingRate, 96),
    totalTrainingHours: pickPositive((p) => p.totalTraingHours, 25),
  };
}

/**
 * Converts backend relative image paths into valid full URLs
 * and normalizes legacy `/uploads/students/` paths to `/uploads/student/`.
 */
export function buildImageUrl(path?: string | null): string {
  if (!path || !path.trim()) return "";

  let clean = path.trim();

  // Normalize legacy plural student upload path
  if (clean.includes("/uploads/students/")) {
    clean = clean.replace("/uploads/students/", "/uploads/student/");
  }

  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }

  const relativePath = clean.startsWith("/") ? clean : `/${clean}`;
  return `${API_BASE_URL}${relativePath}`;
}

async function isImageReachable(url: string): Promise<boolean> {
  if (!url) return false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(url, {
      method: "HEAD",
      signal: controller.signal,
      next: { revalidate: 60 },
    });
    clearTimeout(timer);
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchGallery(): Promise<GalleryItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/Gallery`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.error(`Failed to fetch gallery: ${res.status}`);
      return [];
    }
    const items: GalleryItem[] = await res.json();
    const sorted = items
      .filter((item) => item.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder || a.galleryId - b.galleryId);

    // Keep only gallery items whose image actually resolves on the backend
    const checked = await Promise.all(
      sorted.map(async (item) => {
        const fullUrl = buildImageUrl(item.imageUrl);
        const ok = await isImageReachable(fullUrl);
        return ok ? item : null;
      })
    );
    return checked.filter((item): item is GalleryItem => item !== null);
  } catch (err) {
    console.error("Error fetching gallery:", err);
    return [];
  }
}

export async function fetchStudents(): Promise<StudentItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/Students`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.error(`Failed to fetch students: ${res.status}`);
      return [];
    }
    const items: StudentItem[] = await res.json();
    const sorted = items
      .filter((item) => item.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder || a.studentId - b.studentId);

    const checked = await Promise.all(
      sorted.map(async (item) => {
        if (!item.photoUrl) return item;
        const fullUrl = buildImageUrl(item.photoUrl);
        const ok = await isImageReachable(fullUrl);
        return ok ? item : { ...item, photoUrl: null };
      })
    );
    return checked;
  } catch (err) {
    console.error("Error fetching students:", err);
    return [];
  }
}

export async function fetchPricing(): Promise<PricingItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/Pricing`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.error(`Failed to fetch pricing: ${res.status}`);
      return [];
    }
    const data = await res.json();
    const items: PricingItem[] = Array.isArray(data) ? data : [data];
    return items.filter((item) => item.isActive);
  } catch (err) {
    console.error("Error fetching pricing:", err);
    return [];
  }
}
