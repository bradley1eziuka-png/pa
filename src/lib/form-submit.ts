// ───────────────────────────────────────────────────────────────────────────
// Inquiry form delivery. Every form on the site submits through this module,
// so the endpoint, subject, and messages live in one place.
//
// Success is returned only when Formspree answers 2xx. Network failures and
// non-2xx answers return { status: "error" }. A Formspree form endpoint is
// public by design; no secrets live here.
// ───────────────────────────────────────────────────────────────────────────

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mwlogqbv";
export const FORM_SUBJECT = "New Website Inquiry — Painting P.A.";

export const FORM_SUCCESS_MESSAGE =
  "Thank you for reaching out to Painting P.A.! We've received your estimate request and will be in touch soon to discuss your project.";
export const FORM_ERROR_MESSAGE =
  "Something went wrong submitting your request. Please try again or call us directly at (412) 758-5021.";

export type EstimateValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  details: string;
};

export type SubmitResult = { status: "success" } | { status: "error" };

export async function submitEstimate(
  values: EstimateValues,
  honeypot: string,
  source = "Homepage estimate form",
  serviceArea = "",
): Promise<SubmitResult> {
  if (honeypot) return { status: "error" }; // bot filled the hidden field

  const page = typeof window !== "undefined" ? window.location.href : "";

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: FORM_SUBJECT,
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        service: values.service,
        location: values.location.trim(),
        message: values.details.trim(),
        form_source: source,
        ...(serviceArea ? { service_area: serviceArea } : {}),
        page,
      }),
    });
    return res.ok ? { status: "success" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
