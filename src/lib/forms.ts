/**
 * Form submission. Client-safe: never import data.ts or content JSON here, or the whole
 * content tree ends up in the browser bundle. The page reads `site.forms.endpoint` on the
 * server and passes it to the form component, which passes it in here.
 */
import {
  contactFormSchema,
  reserveFormSchema,
  type ContactFormInput,
  type FormKind,
  type ReserveFormInput,
  type SubmitFormResult,
} from "./schema";

type Submission =
  | { kind: "contact"; input: ContactFormInput }
  | { kind: "reserve"; input: ReserveFormInput };

function mockReference(kind: FormKind): string {
  const prefix = kind === "reserve" ? "R" : "C";
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${code}`;
}

export async function submitForm(
  submission: Submission,
  endpoint: string,
): Promise<SubmitFormResult> {
  const parsed =
    submission.kind === "reserve"
      ? reserveFormSchema.safeParse(submission.input)
      : contactFormSchema.safeParse(submission.input);

  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data;
  if (company) return { ok: true, reference: mockReference(submission.kind) };

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${submission.kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, reference: mockReference(submission.kind) };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: submission.kind, ...values }),
    });
    return res.ok
      ? { ok: true, reference: mockReference(submission.kind) }
      : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
