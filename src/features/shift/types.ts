export interface Shift {
  id: string;
  userId: string;
  username: string;
  userFullName: string;
  openingCash?: number | null;
  closingCash?: number | null;
  status: "OPEN" | "CLOSED";
  openedAt: string;
  closedAt?: string | null;
  expectedCash?: number;
  cashDifference?: number;
}

export interface OpenShiftRequest {
  openingCash?: number;
}