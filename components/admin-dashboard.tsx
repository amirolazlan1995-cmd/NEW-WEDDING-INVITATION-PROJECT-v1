"use client";

import { useState } from "react";
import { Download, ImagePlus, Lock, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { wedding } from "@/lib/wedding-data";

export function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [status, setStatus] = useState("");

  async function login(formData: FormData) {
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: formData.get("email"), password: formData.get("password") })
    });
    setLoggedIn(response.ok);
    setStatus(response.ok ? "Admin session active." : "Login failed.");
  }

  async function saveSettings(formData: FormData) {
    const response = await fetch("/api/settings", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData.entries())),
      headers: { "Content-Type": "application/json" }
    });
    setStatus(response.ok ? "Wedding details saved." : "Could not save details.");
  }

  async function upload(formData: FormData) {
    const response = await fetch("/api/upload", { method: "POST", body: formData });
    setStatus(response.ok ? "Image uploaded and optimized." : "Upload failed.");
  }

  if (!loggedIn) {
    return (
      <form action={login} className="mx-auto max-w-md rounded-[8px] border border-champagne/30 bg-white/60 p-6 shadow-veil backdrop-blur-xl">
        <Lock className="h-5 w-5 text-soft-gold" />
        <h1 className="mt-5 font-display text-5xl">Admin Login</h1>
        <div className="mt-6 space-y-4">
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="password" type="password" placeholder="Password" required />
          <Button className="w-full">Login</Button>
          {status ? <p className="text-sm text-ink-soft">{status}</p> : null}
        </div>
      </form>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-luxury text-xs uppercase tracking-[0.3em] text-soft-gold">Dashboard</p>
          <h1 className="font-display text-5xl">Wedding Control Room</h1>
        </div>
        <Button asChild variant="gold">
          <a href="/api/rsvp/export">
            <Download className="h-4 w-4" />
            Export RSVP
          </a>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
        <form action={saveSettings} className="rounded-[8px] border border-champagne/30 bg-white/60 p-6 shadow-veil backdrop-blur-xl">
          <h2 className="font-display text-4xl">Wedding Details</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Input name="groomName" defaultValue={wedding.couple.groom} placeholder="Groom" />
            <Input name="brideName" defaultValue={wedding.couple.bride} placeholder="Bride" />
            <Input name="date" defaultValue={wedding.date} placeholder="Date ISO" />
            <Input name="dayLabel" defaultValue={wedding.dayLabel} placeholder="Hari" />
            <Input name="akadTime" defaultValue={wedding.akadNikah} placeholder="Akad Nikah" />
            <Input name="receptionTime" defaultValue={wedding.reception} placeholder="Majlis Persandingan" />
            <Input name="venueName" defaultValue={wedding.venue} placeholder="Lokasi" />
            <Input name="dressCode" defaultValue={wedding.dressCode} placeholder="Dress Code" />
            <Input name="rsvpDeadline" defaultValue={wedding.rsvpDeadline} placeholder="RSVP Deadline" />
            <Input name="mapsUrl" defaultValue={wedding.mapsUrl} placeholder="Google Maps URL" />
          </div>
          <Textarea name="address" defaultValue={wedding.address} className="mt-4" placeholder="Address" />
          <div className="mt-6">
            <Button>
              <Save className="h-4 w-4" />
              Save Details
            </Button>
          </div>
        </form>

        <div className="space-y-6">
          <form action={upload} className="rounded-[8px] border border-champagne/30 bg-white/60 p-6 shadow-veil backdrop-blur-xl">
            <ImagePlus className="h-5 w-5 text-soft-gold" />
            <h2 className="mt-4 font-display text-4xl">Gallery Upload</h2>
            <div className="mt-6 space-y-4">
              <Input name="alt" placeholder="Image description" />
              <Input name="file" type="file" accept="image/*" required />
              <Button className="w-full">Upload</Button>
            </div>
          </form>

          <form action={saveSettings} className="rounded-[8px] border border-champagne/30 bg-white/60 p-6 shadow-veil backdrop-blur-xl">
            <h2 className="font-display text-4xl">Gift & Music</h2>
            <div className="mt-6 space-y-4">
              <Input name="musicUrl" defaultValue={wedding.musicUrl} placeholder="Music URL" />
              <Input name="bankName" defaultValue={wedding.gift.bankName} placeholder="Bank" />
              <Input name="bankAccountName" defaultValue={wedding.gift.accountName} placeholder="Account Name" />
              <Input name="bankAccountNumber" defaultValue={wedding.gift.accountNumber} placeholder="Account Number" />
              <Input name="registryUrl" defaultValue={wedding.gift.registryUrl} placeholder="Gift Registry URL" />
              <Button className="w-full">Save Gift Details</Button>
            </div>
          </form>
        </div>
      </div>
      {status ? <p className="text-center text-sm text-ink-soft">{status}</p> : null}
    </div>
  );
}
