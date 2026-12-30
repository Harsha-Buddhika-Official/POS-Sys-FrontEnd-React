export interface Customer {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  status: "ACTIVE" | "INACTIVE";
}

export interface CustomerForm {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface CustomerRequest {
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
}