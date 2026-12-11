"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { referencesSchema } from "@/lib/schemas";
import { Field, FormStatus, Honeypot, SubmitButton, inputStyles, toFormData } from "./fields";
import { useContactSubmit } from "./useContactSubmit";

const emptyRef = { name: "", relationship: "", contact: "" };

export function ReferencesForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(referencesSchema),
    defaultValues: {
      candidateName: "",
      candidateEmail: "",
      submittedBy: "candidate" as const,
      references: [emptyRef, emptyRef, emptyRef],
      notes: "",
      website: "",
    },
  });
  const { pending, status, send } = useContactSubmit("references", setError, () => reset());

  return (
    <form
      noValidate
      aria-labelledby="references-form-title"
      onSubmit={handleSubmit((values) => send(toFormData(values)))}
      className="relative grid gap-6 sm:grid-cols-2"
    >
      <h3 id="references-form-title" className="sr-only">
        References submission form
      </h3>

      <fieldset className="sm:col-span-2">
        <legend className="label text-ink">Submitted by</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {(
            [
              ["candidate", "The candidate"],
              ["referee", "A referee"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-center gap-3 border border-rule px-4 has-checked:border-ink has-checked:bg-paper"
            >
              <input
                type="radio"
                value={value}
                {...register("submittedBy")}
                className="size-4 accent-rosso"
              />
              <span className="text-sm">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="ref-cname" label="Candidate name" required error={errors.candidateName?.message}>
        {(a) => <input {...a} {...register("candidateName")} className={inputStyles} />}
      </Field>
      <Field
        id="ref-cemail"
        label="Candidate email"
        required
        hint="As used on the application"
        error={errors.candidateEmail?.message}
      >
        {(a) => (
          <input
            {...a}
            {...register("candidateEmail")}
            type="email"
            inputMode="email"
            className={inputStyles}
          />
        )}
      </Field>

      {[0, 1, 2].map((i) => {
        const e = errors.references?.[i];
        return (
          <fieldset key={i} className="border-t border-rule pt-5 sm:col-span-2">
            <legend className="float-left w-full pb-4 label text-brass tabular-nums">
              Reference {String(i + 1).padStart(2, "0")}
            </legend>
            <div className="clear-both grid gap-5 sm:grid-cols-3">
              <Field id={`ref-${i}-name`} label="Name" required error={e?.name?.message}>
                {(a) => (
                  <input {...a} {...register(`references.${i}.name`)} className={inputStyles} />
                )}
              </Field>
              <Field id={`ref-${i}-rel`} label="Relationship" error={e?.relationship?.message}>
                {(a) => (
                  <input
                    {...a}
                    {...register(`references.${i}.relationship`)}
                    placeholder="e.g. former employer"
                    className={inputStyles}
                  />
                )}
              </Field>
              <Field
                id={`ref-${i}-contact`}
                label="Email or phone"
                required
                error={e?.contact?.message}
              >
                {(a) => (
                  <input {...a} {...register(`references.${i}.contact`)} className={inputStyles} />
                )}
              </Field>
            </div>
          </fieldset>
        );
      })}
      {errors.references?.message ? (
        <p className="text-sm text-rosso sm:col-span-2">{errors.references.message}</p>
      ) : null}

      <Field
        id="ref-notes"
        label="Notes or links"
        error={errors.notes?.message}
        className="border-t border-rule pt-5 sm:col-span-2"
      >
        {(a) => (
          <textarea {...a} {...register("notes")} rows={4} className={`${inputStyles} resize-y`} />
        )}
      </Field>
      <Honeypot {...register("website")} />
      <div className="flex flex-col gap-4 sm:col-span-2">
        <FormStatus status={status} />
        <div>
          <SubmitButton pending={pending}>Submit references</SubmitButton>
        </div>
      </div>
    </form>
  );
}
