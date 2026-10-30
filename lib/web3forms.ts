export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export type SubmitResult = { ok: true } | { ok: false; message: string };

/** Posts a form to Web3Forms, which emails the submission to the site owner. */
export async function submitToWeb3Forms(fields: Record<string, string>): Promise<SubmitResult> {
  if (!WEB3FORMS_KEY) {
    return { ok: false, message: "The form isn’t connected yet. Please reach us on WhatsApp." };
  }
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...fields }),
    });
    const data = (await res.json()) as { success?: boolean; message?: string };
    return data.success ? { ok: true } : { ok: false, message: data.message ?? "Something went wrong." };
  } catch {
    return { ok: false, message: "Network error. Please try again or reach us on WhatsApp." };
  }
}
