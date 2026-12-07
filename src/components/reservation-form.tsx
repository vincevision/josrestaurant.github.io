"use client";

import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { getReservationUrl, siteConfig } from "@/data/site";

export function ReservationForm() {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = getReservationUrl({
      name: String(data.get("name") || ""),
      phone: String(data.get("phone") || ""),
      date: String(data.get("date") || ""),
      time: String(data.get("time") || ""),
      guests: String(data.get("guests") || ""),
    });
    setGuestName(String(data.get("name") || ""));
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (preparedUrl) {
    return (
      <div className="rounded-[28px] bg-brand-section p-7 text-on-brand-section sm:p-9" role="status">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold text-brand-ink"><Check size={24} /></span>
        <h3 className="mt-6 font-display text-3xl">Almost at the table, {guestName.split(" ")[0]}.</h3>
        <p className="mt-3 text-sm leading-relaxed text-on-brand-section/70">Your request is ready in WhatsApp. Send it to our team and we&apos;ll confirm availability.</p>
        <a href={preparedUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-brand-ink">
          Open WhatsApp <ArrowUpRight size={17} />
        </a>
        <button type="button" onClick={() => setPreparedUrl(null)} className="mt-5 block text-xs text-on-brand-section/60 underline underline-offset-4">Make another request</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[28px] border border-line/10 bg-surface-raised/70 p-6 shadow-[0_20px_70px_rgba(11,61,46,0.06)] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-red">Save your seat</p>
          <h3 className="mt-2 font-display text-3xl text-brand-ink">Request a table</h3>
        </div>
        <MessageCircle size={25} className="text-brand-ink" />
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink/60">Send a reservation request to our team on WhatsApp. We&apos;ll reply to confirm.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="form-field sm:col-span-2">
          <span>Your name</span>
          <input name="name" type="text" required autoComplete="name" placeholder="e.g. Amina Otieno" />
        </label>
        <label className="form-field">
          <span>Phone number</span>
          <input name="phone" type="tel" required autoComplete="tel" placeholder="07XX XXX XXX" />
        </label>
        <label className="form-field">
          <span>Guests</span>
          <select name="guests" defaultValue="2">
            {Array.from({ length: 8 }).map((_, index) => <option key={index} value={index + 1}>{index + 1} {index === 0 ? "guest" : "guests"}</option>)}
            <option value="8+">8+ (please call)</option>
          </select>
        </label>
        <label className="form-field">
          <span>Date</span>
          <input name="date" type="date" required min={today} defaultValue={today} />
        </label>
        <label className="form-field">
          <span>Time</span>
          <select name="time" defaultValue="19:00">
            <option>12:30</option><option>13:30</option><option>15:00</option><option>17:00</option><option>18:00</option><option>19:00</option><option>20:00</option>
          </select>
        </label>
      </div>

      <button type="submit" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-section px-6 py-3 text-sm font-bold text-on-brand-section transition-colors hover:bg-red">
        Send request on WhatsApp <ArrowUpRight size={17} />
      </button>
      <p className="mt-3 text-center text-[10px] leading-relaxed text-ink/60">{siteConfig.reservationNote}</p>
    </form>
  );
}
