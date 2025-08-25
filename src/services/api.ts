import { Formation, SessionDate, ReservationFormData } from "../types";
import { mockFormations, mockSessions } from "../mock/data";

const USE_MOCK = (
  (import.meta.env.VITE_USE_MOCK as string | undefined) ??
  (import.meta.env.MODE === "production" ? "true" : "false")
) === "true";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export async function fetchFormations(): Promise<Formation[]> {
  if (USE_MOCK) {
    return Promise.resolve(mockFormations);
  }
  const res = await fetch(`${API_BASE}/formations`);
  return res.json();
}

export async function fetchSessions(): Promise<SessionDate[]> {
  if (USE_MOCK) {
    return Promise.resolve(mockSessions);
  }
  const res = await fetch(`${API_BASE}/formations/ses`);
  return res.json();
}

export async function submitReservation(data: ReservationFormData): Promise<{ ok: boolean }>{
  if (USE_MOCK) {
    console.log("[MOCK] submitReservation", data);
    return Promise.resolve({ ok: true });
  }
  const res = await fetch(`${API_BASE}/reservation/formation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Reservation failed");
  return { ok: true };
}

export async function submitProjectStudy(payload: {
  projectName: string;
  domain: string;
  email: string;
  phone: string;
  sessionId: string;
  message: string;
}): Promise<{ ok: boolean }>{
  if (USE_MOCK) {
    console.log("[MOCK] submitProjectStudy", payload);
    return Promise.resolve({ ok: true });
  }
  const res = await fetch(`${API_BASE}/reservation/project`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Project study submit failed");
  return { ok: true };
}

export async function submitContact(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: boolean }>{
  if (USE_MOCK) {
    console.log("[MOCK] submitContact", payload);
    return Promise.resolve({ ok: true });
  }
  const res = await fetch(`${API_BASE}/contact/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Contact submit failed");
  return { ok: true };
}


