import { supabase } from "./supabase";

export type EnquirySource = "enquiry" | "owner_rent" | "owner_sell";

export interface EnquiryInput {
  source: EnquirySource;
  name: string;
  phone: string;
  message: string;
  interest: string | null;
  city: string | null;
  page_url: string | null;
}

export interface Enquiry extends EnquiryInput {
  id: number;
  created_at: string;
  status: "new" | "contacted" | "closed";
}

const PHONE = /^[+\d][\d\s-]{7,16}$/;

/** Validates and stores one form submission. Never throws. */
export async function saveEnquiry(row: EnquiryInput): Promise<{ ok: true } | { ok: false; error: string }> {
  if (row.name.length < 2) return { ok: false, error: "Please enter your name." };
  if (!PHONE.test(row.phone)) return { ok: false, error: "Please enter a valid phone number." };
  if (!supabase) return { ok: false, error: "Form is not connected yet. Please call +91 80805 10055." };
  const { error } = await supabase.from("enquiries").insert(row);
  if (error) return { ok: false, error: "Could not send right now. Please call +91 80805 10055." };
  return { ok: true };
}
