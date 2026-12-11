"use client";

import { useState, useTransition } from "react";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { submitContact } from "@/app/contact/actions";
import type { ActionResult, FormKind } from "@/lib/schemas";

/** Wraps the server action: pending state, status message, server-side field errors. */
export function useContactSubmit<T extends FieldValues>(
  kind: FormKind,
  setError: UseFormSetError<T>,
  onSuccess: () => void,
) {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<ActionResult | null>(null);

  const send = (formData: FormData) =>
    new Promise<void>((resolve) => {
      startTransition(async () => {
        setStatus(null);
        try {
          const result = await submitContact(kind, formData);
          setStatus(result);
          if (result.ok) onSuccess();
          else if (result.fieldErrors) {
            for (const [field, messages] of Object.entries(result.fieldErrors)) {
              if (messages?.[0]) setError(field as Path<T>, { message: messages[0] });
            }
          }
        } catch {
          setStatus({
            ok: false,
            message: "Network error. Please try again, or email info@debbiemotors.com.",
          });
        }
        resolve();
      });
    });

  return { pending, status, send };
}
