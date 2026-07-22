import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  phone: z.string().trim().max(30).optional().default(""),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(0).optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: "Please check the submitted fields and try again." },
      { status: 400 },
    );
  }

  if (result.data.website) {
    return new Response(null, { status: 204 });
  }

  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;

  if (!webhookUrl) {
    return Response.json(
      { error: "Online enquiries are temporarily unavailable. Please contact us by phone or email." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result.data),
      cache: "no-store",
    });

    if (!response.ok) throw new Error("Contact webhook rejected the request.");
  } catch {
    return Response.json(
      { error: "We could not send your enquiry. Please try again or contact us directly." },
      { status: 502 },
    );
  }

  return Response.json({ message: "Thank you. Your enquiry has been sent." }, { status: 202 });
}
