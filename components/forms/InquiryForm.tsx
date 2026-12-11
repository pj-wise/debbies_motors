"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { inquirySchema, inquiryTopics } from "@/lib/schemas";
import { Field, FormStatus, Honeypot, SubmitButton, inputStyles, toFormData } from "./fields";
import { useContactSubmit } from "./useContactSubmit";

export function InquiryForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      vehicle: "",
      topic: "Consultation",
      location: "",
      message: "",
      website: "",
    },
  });
  const { pending, status, send } = useContactSubmit("inquiry", setError, () => reset());

  return (
    <form
      noValidate
      aria-labelledby="inquiry-form-title"
      onSubmit={handleSubmit((values) => send(toFormData(values)))}
      className="relative grid gap-6 sm:grid-cols-2"
    >
      <h3 id="inquiry-form-title" className="sr-only">
        General inquiry form
      </h3>
      <Field id="inq-name" label="Name" required error={errors.name?.message}>
        {(a) => <input {...a} {...register("name")} autoComplete="name" className={inputStyles} />}
      </Field>
      <Field id="inq-email" label="Email" required error={errors.email?.message}>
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
      <Field id="inq-phone" label="Phone" error={errors.phone?.message}>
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
      <Field id="inq-topic" label="Topic" required error={errors.topic?.message}>
        {(a) => (
          <div className="relative">
            <select
              {...a}
              {...register("topic")}
              className={`${inputStyles} appearance-none pr-11`}
            >
              {inquiryTopics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              strokeWidth={1.5}
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-stone"
            />
          </div>
        )}
      </Field>
      <Field
        id="inq-vehicle"
        label="Vehicle"
        hint="Year, make and model"
        error={errors.vehicle?.message}
      >
        {(a) => <input {...a} {...register("vehicle")} className={inputStyles} />}
      </Field>
      <Field
        id="inq-location"
        label="Car's location"
        hint="City or neighbourhood, for mobile work"
        error={errors.location?.message}
      >
        {(a) => (
          <input
            {...a}
            {...register("location")}
            autoComplete="address-level2"
            className={inputStyles}
          />
        )}
      </Field>
      <Field
        id="inq-message"
        label="Message"
        required
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        {(a) => (
          <textarea
            {...a}
            {...register("message")}
            rows={6}
            className={`${inputStyles} resize-y`}
          />
        )}
      </Field>
      <Honeypot {...register("website")} />
      <div className="flex flex-col gap-4 sm:col-span-2">
        <FormStatus status={status} />
        <div>
          <SubmitButton pending={pending}>Send inquiry</SubmitButton>
        </div>
      </div>
    </form>
  );
}
