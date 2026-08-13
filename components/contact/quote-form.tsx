"use client";

import { useState, type FormEvent } from "react";
import { useDictionary } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CONTACT_EMAIL } from "@/lib/contact";

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground " +
  "placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function QuoteForm() {
  const dict = useDictionary().contact.form;
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [details, setDetails] = useState("");
  const [existing, setExisting] = useState<"yes" | "no" | "">("");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const lines = [
      `${dict.name}: ${name}`,
      `${dict.contact}: ${contact}`,
      `${dict.existingProject}: ${existing === "yes" ? dict.existingYes : existing === "no" ? dict.existingNo : "—"}`,
      `${dict.deadline}: ${deadline || "—"}`,
      `${dict.budget}: ${budget || "—"}`,
      "",
      details,
    ];

    const subject = encodeURIComponent(`${dict.title} — ${name || ""}`.trim());
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <Card>
      <h2 className="font-semibold">{dict.title}</h2>
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs text-muted uppercase">
              {dict.name}
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="contact" className="mb-1.5 block text-xs text-muted uppercase">
              {dict.contact}
            </label>
            <input
              id="contact"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="details" className="mb-1.5 block text-xs text-muted uppercase">
            {dict.details}
          </label>
          <textarea
            id="details"
            required
            rows={4}
            placeholder={dict.detailsPlaceholder}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs text-muted uppercase">{dict.existingProject}</span>
          <div className="flex gap-4">
            {(["yes", "no"] as const).map((value) => (
              <label key={value} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="existing"
                  checked={existing === value}
                  onChange={() => setExisting(value)}
                  className="accent-accent"
                />
                {value === "yes" ? dict.existingYes : dict.existingNo}
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="deadline" className="mb-1.5 block text-xs text-muted uppercase">
              {dict.deadline}
            </label>
            <input
              id="deadline"
              placeholder={dict.deadlinePlaceholder}
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="budget" className="mb-1.5 block text-xs text-muted uppercase">
              {dict.budget}
            </label>
            <input
              id="budget"
              placeholder={dict.budgetPlaceholder}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>

        <Button type="submit" className="w-full sm:w-auto">
          {dict.submit}
        </Button>
        <p className="text-xs text-muted">{dict.note}</p>
      </form>
    </Card>
  );
}
