import crypto from "node:crypto";
import { NextResponse } from "next/server";

interface VerifyPaymentBody {
  razorpay_order_id?: unknown;
  razorpay_payment_id?: unknown;
  razorpay_signature?: unknown;
}

export async function POST(request: Request) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keySecret) {
    return NextResponse.json(
      { ok: false, verified: false, error: "Razorpay secret is not configured." },
      { status: 500 }
    );
  }

  let body: VerifyPaymentBody;
  try {
    body = (await request.json()) as VerifyPaymentBody;
  } catch {
    return NextResponse.json(
      { ok: false, verified: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const orderId =
    typeof body.razorpay_order_id === "string"
      ? body.razorpay_order_id.trim()
      : "";
  const paymentId =
    typeof body.razorpay_payment_id === "string"
      ? body.razorpay_payment_id.trim()
      : "";
  const signature =
    typeof body.razorpay_signature === "string"
      ? body.razorpay_signature.trim()
      : "";

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json(
      {
        ok: false,
        verified: false,
        error:
          "razorpay_order_id, razorpay_payment_id, and razorpay_signature are required.",
      },
      { status: 400 }
    );
  }

  const expectedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expectedSignature, "utf8");
  const receivedBuf = Buffer.from(signature, "utf8");

  const isMatch =
    expectedBuf.length === receivedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, receivedBuf);

  if (!isMatch) {
    return NextResponse.json(
      { ok: false, verified: false, error: "Invalid payment signature." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    verified: true,
    order_id: orderId,
    payment_id: paymentId,
  });
}
