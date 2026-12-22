import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const DEFAULT_AMOUNT_PAISE = 32500; // ₹325 (~$3.85 launch price)
const DEFAULT_CURRENCY = "INR";

interface CreateOrderBody {
  amount?: unknown;
  currency?: unknown;
  receipt?: unknown;
}

export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    return NextResponse.json(
      { ok: false, error: "Razorpay credentials are not configured." },
      { status: 401 }
    );
  }

  let body: CreateOrderBody = {};
  try {
    body = (await request.json()) as CreateOrderBody;
  } catch {
    body = {};
  }

  const rawAmount =
    body.amount === undefined ? DEFAULT_AMOUNT_PAISE : Number(body.amount);
  const amount = Math.round(rawAmount);
  const currency =
    typeof body.currency === "string" && body.currency.trim().length > 0
      ? body.currency.trim().toUpperCase()
      : DEFAULT_CURRENCY;
  const receipt =
    typeof body.receipt === "string" && body.receipt.trim().length > 0
      ? body.receipt.trim().slice(0, 40)
      : `craya_${Date.now()}`;

  if (!Number.isFinite(amount) || amount < 100) {
    return NextResponse.json(
      { ok: false, error: "Amount must be at least 100 paise." },
      { status: 400 }
    );
  }

  try {
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt,
    });

    return NextResponse.json({
      ok: true,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err: unknown) {
    const statusCode =
      err && typeof err === "object" && "statusCode" in err
        ? Number((err as { statusCode: unknown }).statusCode)
        : 500;
    const message =
      err &&
      typeof err === "object" &&
      "error" in err &&
      err.error &&
      typeof err.error === "object" &&
      "description" in err.error &&
      typeof (err.error as { description: unknown }).description === "string"
        ? (err.error as { description: string }).description
        : err instanceof Error
          ? err.message
          : "Failed to create Razorpay order.";

    if (statusCode === 401) {
      return NextResponse.json(
        { ok: false, error: "Razorpay authentication failed." },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
