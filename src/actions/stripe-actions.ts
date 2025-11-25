"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { stripe } from "@/lib/stripe"
import { redirect } from "next/navigation"

const STRIPE_PRICE_ID = process.env.STRIPE_PRICE_ID

export async function createCheckoutSession() {
  const session = await auth()
  
  if (!session?.user?.email) {
    return { error: "Unauthorized" }
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!user) {
    return { error: "User not found" }
  }

  // Mock mode if no Stripe key
  if (!process.env.STRIPE_SECRET_KEY) {
    console.log("Mocking Stripe Checkout for", user.email)
    // Simulate DB update
    await prisma.user.update({
      where: { id: user.id },
      data: { 
        isPro: true
      }
    })
    
    // Actually, let's just redirect to a success page
    redirect("/dashboard/billing?success=true")
  }

  // Real Stripe implementation
  let customerId = user.stripeCustomerId

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email!,
      name: user.name!,
    })
    customerId = customer.id
    
    await prisma.user.update({
      where: { id: user.id },
      data: { stripeCustomerId: customerId }
    })
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: STRIPE_PRICE_ID,
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/upgrade?canceled=true`,
    metadata: {
      userId: user.id,
    },
  })

  if (!checkoutSession.url) {
    return { error: "Failed to create checkout session" }
  }

  redirect(checkoutSession.url)
}
