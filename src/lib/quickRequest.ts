import { appPath } from "@/lib/paths";

export type EquipmentKind = "heat-exchanger" | "pump-station";

export const OPEN_QUICK_REQUEST_EVENT = "open-quick-request-modal";

const MOBILE_MAX_WIDTH = "(max-width: 767px)";

export function isMobileQuickRequestViewport() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOBILE_MAX_WIDTH).matches;
}

export function getQuickRequestPath(kind: EquipmentKind) {
  return `${appPath("/request/")}?kind=${kind}`;
}

export function openQuickRequestModal(kind: EquipmentKind) {
  if (isMobileQuickRequestViewport()) {
    window.location.assign(getQuickRequestPath(kind));
    return;
  }

  window.dispatchEvent(
    new CustomEvent(OPEN_QUICK_REQUEST_EVENT, { detail: { kind } }),
  );
}

export function getEquipmentKindByCategoryId(
  categoryId: string,
): EquipmentKind {
  return categoryId === "nasosnye-stancii" ? "pump-station" : "heat-exchanger";
}
