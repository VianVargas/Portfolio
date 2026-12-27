"use client";

import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 30_000;

const field =
  "mt-1 block w-full border-b-2 border-ink bg-transparent pt-2.5 pb-3 font-normal placeholder:text-ink/80 focus-visible:bg-paper/40";

type Status = "idle" | "sending" | "sent" | "failed";

function isSuccess(body: unknown) {
  return (
    typeof body === "object" &&
    body !== null &&
    "success" in body &&
    body.success === true
  );
}

async function send(data: FormData) {
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok && isSuccess(await response.json());
  } catch {
    return false;
  }
}

/** `required` accepts a field with only spaces in it, so check for that too. */
function reportBlankField(form: HTMLFormElement) {
  const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    "[required]",
  );
  for (const input of fields) {
    if (input.value.trim() === "") {
      input.setCustomValidity("Please fill out this field.");
      input.reportValidity();
      return true;
    }
  }
  return false;
}

interface Props {
  /** Shown as the fallback when sending fails. */
  email: string;
}

export default function ContactForm({ email }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const isSending = status === "sending";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (isSending || reportBlankField(form)) return;

    setStatus("sending");
    const wasSent = await send(new FormData(form));
    // Only a sent message is cleared. A failed one stays for another try.
    if (wasSent) form.reset();
    setStatus(wasSent ? "sent" : "failed");
  };

  const clearFieldError = (event: FormEvent<HTMLFormElement>) => {
    const { target } = event;
    if (
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement
    ) {
      target.setCustomValidity("");
    }
  };

  return (
    // The action and method let the form send before or without JavaScript.
    <form
      action={ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      onInput={clearFieldError}
      className="space-y-6.5 font-bold"
    >
      <input
        type="hidden"
        name="access_key"
        value={process.env.NEXT_PUBLIC_WEB3FORM_KEY ?? ""}
      />
      <input type="hidden" name="subject" value="New message from your portfolio" />
      {/* Spam trap: people never see this, and Web3Forms rejects the message
          if it is ticked. */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-x-8 gap-y-6.5 sm:grid-cols-2 wide:grid-cols-1 lg:grid-cols-2">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            readOnly={isSending}
            className={field}
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="your.email@example.com"
            required
            readOnly={isSending}
            className={field}
          />
        </label>
      </div>
      <label className="block">
        Message
        <textarea
          name="message"
          placeholder="Your message..."
          required
          readOnly={isSending}
          className={`${field} h-32.5 resize-y`}
        />
      </label>

      {/* aria-disabled keeps keyboard focus on the button while sending. */}
      <Button
        type="submit"
        variant="ink"
        aria-disabled={isSending}
        className="mt-3.5 max-sm:w-full aria-disabled:cursor-default"
      >
        <Mail aria-hidden="true" size={20} strokeWidth={1.7} />
        {isSending ? "Sending..." : "Send message"}
      </Button>

      <div role="status">
        {status === "sent" && (
          <p className="bg-paper px-5 py-4">Thank you. Your message was sent.</p>
        )}
        {status === "failed" && (
          <p className="bg-paper px-5 py-4">
            Sorry, your message didn&apos;t send. It&apos;s still here, so you
            can try again, or email me at{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
