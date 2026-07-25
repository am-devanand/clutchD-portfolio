export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faq: FAQItem[] = [
  {
    category: "Getting Started",
    question: "How does ClutchD work?",
    answer:
      "Tell us what your vehicle needs, set your location, and choose a time. We match you with vetted professionals nearby. Track their arrival in real time, pay securely through the app, and release funds only when you're satisfied.",
  },
  {
    category: "Getting Started",
    question: "Is ClutchD available in my city?",
    answer:
      "ClutchD is currently available in 200+ cities across India. Check the app or website for your specific location. We're expanding to new cities every month.",
  },
  {
    category: "Pricing",
    question: "How much does it cost?",
    answer:
      "ClutchD is free to download and browse. You only pay for the service you book. Pricing is transparent — you'll see the full cost before confirming any booking. The platform fee is 15% of the service cost.",
  },
  {
    category: "Pricing",
    question: "Are there any hidden fees?",
    answer:
      "None. The price you see is the price you pay. Mechanics set their own rates, and our platform fee is clearly displayed before booking. No surge pricing, no hidden charges.",
  },
  {
    category: "Mechanics",
    question: "How do I become a ClutchD mechanic?",
    answer:
      "Sign up as a mechanic, complete your profile with your expertise and service areas, and get verified. Once approved, you'll start receiving job requests matched to your skills and location.",
  },
  {
    category: "Mechanics",
    question: "When do I get paid?",
    answer:
      "For Plus and Pro plans, payouts are processed instantly after job completion. Free plan payouts are processed within 24 hours. Funds are transferred directly to your linked bank account.",
  },
  {
    category: "Safety",
    question: "How do you verify mechanics?",
    answer:
      "Every mechanic undergoes a multi-step verification process: identity verification, credential validation, in-person interview, and a probationary period with customer ratings. Only mechanics who maintain a 4.5+ rating remain active.",
  },
  {
    category: "Safety",
    question: "Is my payment information secure?",
    answer:
      "All payments are processed through PCI-compliant infrastructure. Funds are held in escrow and only released when both parties confirm satisfaction. Your payment details are never shared with the mechanic.",
  },
];
