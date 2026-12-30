import { customerApi } from "../api/customerApi";
import type { CustomerForm, CustomerRequest } from "../types";

const PHONE = /^\+?\d{9,15}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "077 123-4567" → "0771234567" */
const cleanPhone = (phone: string) => phone.replace(/[\s-]/g, "");

export function validateCustomer(form: CustomerForm) {
  const errors: Partial<Record<keyof CustomerForm, string>> = {};
  const phone = cleanPhone(form.phone);
  const email = form.email.trim();

  if (!form.name.trim()) errors.name = "Name is required";
  if (!phone) errors.phone = "Phone number is required";
  else if (!PHONE.test(phone)) errors.phone = "Enter 9 to 15 digits";
  if (email && !EMAIL.test(email)) errors.email = "Enter a valid email";
  return errors;
}

const toRequest = (form: CustomerForm): CustomerRequest => ({
  name: form.name.trim(),
  phone: cleanPhone(form.phone) || null,
  email: form.email.trim() || null,
  address: form.address.trim() || null,
});

export const customerService = {
  getAll: () => customerApi.getAll(),

  search: (term: string) => customerApi.search(term.trim()),

  /** id = null නම් අලුත් customer කෙනෙක් */
  save: ({ id, form }: { id: string | null; form: CustomerForm }) =>
    id === null
      ? customerApi.create(toRequest(form))
      : customerApi.update(id, toRequest(form)),

  setActive: ({ id, active }: { id: string; active: boolean }) =>
    customerApi.setActive(id, active),
};