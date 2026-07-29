const STORAGE_KEY = "esds-privacy-v1";

export function hasAcceptedPrivacy() {
  if (typeof window === "undefined") return false;

  return localStorage.getItem(STORAGE_KEY) === "true";
}

export function acceptPrivacy() {
  localStorage.setItem(STORAGE_KEY, "true");
}

export function resetPrivacy() {
  localStorage.removeItem(STORAGE_KEY);
}