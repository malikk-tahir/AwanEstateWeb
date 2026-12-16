"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck } from "lucide-react";
import { submitInquiry } from "@/app/actions";
import {
  inquirySchema,
  propertyInterests,
  type InquiryInput,
  type InquiryValues,
} from "@/lib/validations";
import { Button } from "@/components/ui/Button";

type Status = { type: "idle" } | { type: "success" } | { type: "error"; message: string };

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 px-[30px] text-sm leading-5 font-medium text-ink">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput, unknown, InquiryValues>({
    resolver: zodResolver(inquirySchema),
    mode: "onTouched",
  });

  const onSubmit = async (values: InquiryValues) => {
    setStatus({ type: "idle" });
    try {
      const result = await submitInquiry(values);
      if (result.ok) {
        reset();
        setStatus({ type: "success" });
      } else {
        setStatus({ type: "error", message: result.message });
      }
    } catch {
      setStatus({ type: "error", message: "Something went wrong. Please try again in a moment." });
    }
  };

  const describedBy = (name: keyof InquiryInput) => (errors[name] ? `inquiry-${name}-error` : undefined);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Property inquiry">
      <div className="grid gap-x-5 lg:grid-cols-2">
        <Field id="inquiry-fullName" label="Full name" error={errors.fullName?.message} className="mb-5">
          <input
            id="inquiry-fullName"
            type="text"
            autoComplete="name"
            placeholder="Full name *"
            className="field"
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={describedBy("fullName")}
            {...register("fullName")}
          />
        </Field>
        <Field id="inquiry-email" label="Email address" error={errors.email?.message} className="mb-5">
          <input
            id="inquiry-email"
            type="email"
            autoComplete="email"
            placeholder="Email address *"
            className="field"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            {...register("email")}
          />
        </Field>
        <Field id="inquiry-phone" label="Phone number" error={errors.phone?.message} className="mb-5">
          <input
            id="inquiry-phone"
            type="tel"
            autoComplete="tel"
            placeholder="Phone number *"
            className="field"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            {...register("phone")}
          />
        </Field>
        <Field id="inquiry-interest" label="Property interest" error={errors.interest?.message} className="mb-5">
          <select
            id="inquiry-interest"
            defaultValue=""
            className="field"
            aria-invalid={errors.interest ? true : undefined}
            aria-describedby={describedBy("interest")}
            {...register("interest")}
          >
            <option value="" disabled>
              Your inquiry is about... *
            </option>
            {propertyInterests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </Field>
        <Field id="inquiry-message" label="Message" error={errors.message?.message} className="lg:col-span-2">
          <textarea
            id="inquiry-message"
            placeholder="Write your message..."
            className="field"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            {...register("message")}
          />
        </Field>
      </div>

      <div className="grid items-center gap-x-7.5 pt-[25px] md:grid-cols-2">
        <p className="mb-2.5 text-ink md:mb-0">
          We look forward to hearing from you! <br className="max-lg:hidden" />
          Required fields are marked *
        </p>
        <div className="flex md:justify-end">
          <Button type="submit" variant="black" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting ? "Sending..." : "Schedule a Call"}
          </Button>
        </div>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status.type === "success" && (
          <p className="mt-5 flex items-center gap-2 rounded-[20px] bg-white px-5 py-3.5 font-medium text-ink">
            <CircleCheck className="size-5 shrink-0 text-brand" aria-hidden="true" />
            Thank you! Your inquiry has been received. Our team will contact you shortly.
          </p>
        )}
        {status.type === "error" && (
          <p role="alert" className="mt-5 flex items-center gap-2 rounded-[20px] bg-ink px-5 py-3.5 font-medium text-white">
            <CircleAlert className="size-5 shrink-0" aria-hidden="true" />
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
