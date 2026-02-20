import { stripe } from "@/lib/stripe";

export async function createModelCheckoutSession({
  userId,
  modelId,
  amountCents,
  modelName
}: {
  userId: string;
  modelId: string;
  amountCents: number;
  modelName: string;
}) {
  return stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          product_data: { name: modelName },
          unit_amount: amountCents
        }
      }
    ],
    metadata: { userId, modelId },
    success_url: `${process.env.NEXTAUTH_URL}/dashboard?payment=success`,
    cancel_url: `${process.env.NEXTAUTH_URL}/dashboard?payment=cancelled`
  });
}
