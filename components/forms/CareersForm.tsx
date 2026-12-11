"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Paperclip } from "lucide-react";
import { useRef } from "react";
import { careersSchema } from "@/lib/schemas";
import { Field, FormStatus, Honeypot, SubmitButton, inputStyles, toFormData } from "./fields";
import { useContactSubmit } from "./useContactSubmit";

export function CareersForm() {
  const fileInput = useRef<HTMLInputElement | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(careersSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      specialty: "",
      statement: "",
      cv: undefined as unknown as File,
      website: "",
    },
  });
  const { pending, status, send } = useContactSubmit("careers", setError, () => {
    reset();
    if (fileInput.current) fileInput.current.value = "";
  });

  return (
    <form
      noValidate
      aria-labelledby="careers-form-title"
      onSubmit={handleSubmit(({ cv, ...values }) => send(toFormData(values, { cv })))}
      className="relative grid gap-6 sm:grid-cols-2"
    >
      <h3 id="careers-form-title" className="sr-only">
        Careers application form
      </h3>
      <Field id="car-name" label="Name" required error={errors.name?.message}>
        {(a) => <input {...a} {...register("name")} autoComplete="name" className={inputStyles} />}
      </Field>
      <Field id="car-email" label="Email" required error={errors.email?.message}>
        {(a) => (
          <input
            {...a}
            {...register("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            className={inputStyles}
          />
        )}
      </Field>
      <Field id="car-phone" label="Phone" error={errors.phone?.message}>
        {(a) => (
          <input
            {...a}
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={inputStyles}
          />
        )}
      </Field>
      <Field
        id="car-specialty"
        label="Specialty"
        hint="e.g. electrical, engine, bodywork"
        error={errors.specialty?.message}
      >
        {(a) => <input {...a} {...register("specialty")} className={inputStyles} />}
      </Field>
      <Field
        id="car-statement"
        label="Statement"
        required
        hint="A brief statement of your accomplishments and experience"
        error={errors.statement?.message}
        className="sm:col-span-2"
      >
        {(a) => (
          <textarea
            {...a}
            {...register("statement")}
            rows={6}
            className={`${inputStyles} resize-y`}
          />
        )}
      </Field>
      <Controller
        control={control}
        name="cv"
        render={({ field: { onChange, onBlur, name, value, ref } }) => (
          <Field
            id="car-cv"
            label="CV"
            required
            hint="PDF or Word, up to 5 MB"
            error={errors.cv?.message}
            className="sm:col-span-2"
          >
            {(a) => (
              <div className="relative">
                <input
                  {...a}
                  ref={(el) => {
                    ref(el);
                    fileInput.current = el;
                  }}
                  name={name}
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onBlur={onBlur}
                  onChange={(e) => onChange(e.target.files?.[0])}
                  className="peer absolute inset-0 z-10 cursor-pointer opacity-0"
                />
                <div
                  aria-hidden
                  className={`${inputStyles} flex items-center gap-3 border-dashed peer-hover:border-stone peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rosso peer-aria-invalid:border-rosso`}
                >
                  <Paperclip className="size-4 shrink-0 text-stone" strokeWidth={1.5} />
                  <span className="truncate">
                    {value instanceof File ? value.name : "Choose a file…"}
                  </span>
                </div>
              </div>
            )}
          </Field>
        )}
      />
      <Honeypot {...register("website")} />
      <div className="flex flex-col gap-4 sm:col-span-2">
        <FormStatus status={status} />
        <div>
          <SubmitButton pending={pending}>Send application</SubmitButton>
        </div>
      </div>
    </form>
  );
}
