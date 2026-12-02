import { NextRequest, NextResponse } from "next/server";

export interface EnquiryRequestBody {
  type?: "callback" | "contact";
  name?: string;
  email?: string;
  phone?: string;
  PhoneNumber?: string;
  course?: string;
  message?: string;
  hp_comment?: string;
}

export interface EnquiryResponseBody {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
  data?: {
    receivedAt: string;
    enquiryId: string;
  };
}

// In-memory sliding-window rate limiter: max 5 requests per 15 minutes per IP
interface RateLimitRecord {
  count: number;
  resetAt: number;
}
const rateLimitMap = new Map<string, RateLimitRecord>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 5;

  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (record.count >= maxRequests) {
    return true;
  }

  record.count += 1;
  return false;
}

export async function POST(request: NextRequest): Promise<NextResponse<EnquiryResponseBody>> {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many enquiries from this address. Please wait 15 minutes or call us directly at +44 7944 221018.",
        },
        { status: 429 }
      );
    }

    const body: EnquiryRequestBody = await request.json();

    // Honeypot spam protection: bots populate hidden fields
    if (body.hp_comment && body.hp_comment.trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Enquiry registered.",
        },
        { status: 200 }
      );
    }

    const formType = body.type || (body.name || body.email ? "contact" : "callback");
    const rawPhone = (body.phone || body.PhoneNumber || "").replace(/[\s\-()]/g, "");
    const errors: Record<string, string> = {};

    // Validate phone for both callback and contact requests
    const ukPhoneRegex = /^(?:(?:\+44|0044|0)(?:7\d{9}|[1-9]\d{8,9}))$/;
    if (!rawPhone || !ukPhoneRegex.test(rawPhone)) {
      errors.phone = "Please enter a valid UK contact number (e.g., 07944 221018).";
    }

    if (formType === "contact") {
      if (!body.name || body.name.trim().length < 2) {
        errors.name = "Full name is required (minimum 2 characters).";
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!body.email || !emailRegex.test(body.email.trim())) {
        errors.email = "A valid email address is required.";
      }
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Please correct the form validation errors.",
          errors,
        },
        { status: 400 }
      );
    }

    const enquiryId = `UVA-${Date.now().toString(36).toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const serviceId = process.env.EMAILJS_SERVICE_ID || "service_n3reyyd";
    const userId = process.env.EMAILJS_PUBLIC_KEY || "ydxZLxzBw9siINIEi";
    const templateId =
      formType === "callback"
        ? process.env.EMAILJS_TEMPLATE_CALLBACK || "template_7miahdb"
        : process.env.EMAILJS_TEMPLATE_CONTACT || "template_48dtzq5";

    const templateParams =
      formType === "callback"
        ? {
            PhoneNumber: body.phone || body.PhoneNumber || rawPhone,
          }
        : {
            from_name: body.name?.trim(),
            from_email: body.email?.trim(),
            phone_number: body.phone || rawPhone,
            driving_course: body.course?.trim() || "General Driving Lessons",
            message: body.message?.trim() || "Enquiry from website contact form.",
          };

    try {
      const emailPayload: Record<string, unknown> = {
        service_id: serviceId,
        template_id: templateId,
        user_id: userId,
        template_params: templateParams,
      };

      if (
        process.env.EMAILJS_PRIVATE_KEY &&
        process.env.EMAILJS_PRIVATE_KEY !== "your_emailjs_private_key_here"
      ) {
        emailPayload.accessToken = process.env.EMAILJS_PRIVATE_KEY;
      }

      const origin =
        request.headers.get("origin") ||
        request.headers.get("referer") ||
        process.env.EMAILJS_ORIGIN ||
        "https://www.uvadrivingcourse.com";

      const emailResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: origin,
        },
        body: JSON.stringify(emailPayload),
        signal: AbortSignal.timeout(7000),
      });

      if (!emailResponse.ok) {
        const errorText = await emailResponse.text();
        console.error(`EmailJS dispatch error [${emailResponse.status}]: ${errorText}`);
        return NextResponse.json(
          {
            success: false,
            message: "Email dispatch service is temporarily unavailable. Please call us directly at +44 7944 221018.",
          },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("EmailJS network error:", err);
      return NextResponse.json(
        {
          success: false,
          message: "Email network failure. Please call us directly at +44 7944 221018.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your enquiry has been sent successfully. An instructor will contact you shortly.",
        data: {
          enquiryId,
          receivedAt,
        },
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("Enquiry API Route Error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred. Please call us directly at +44 7944 221018.",
      },
      { status: 500 }
    );
  }
}
