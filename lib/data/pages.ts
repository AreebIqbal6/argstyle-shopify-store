export interface EditorialSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: string;
  imageSide?: 'left' | 'right';
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export interface EditorialPageData {
  slug: string;
  title: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle?: string;
  heroImage?: string;
  intro?: string;
  sections: EditorialSection[];
  formType?: 'contact' | 'wholesale';
  faqItems?: FaqItem[];
}

export const EDITORIAL_PAGES: Record<string, EditorialPageData> = {
  'about-us': {
    slug: 'about-us',
    title: 'About Us',
    metaDescription: 'Meet ARG Style Pakistan — contemporary everyday clothing and footwear crafted for men, women, and youth across Pakistan.',
    heroTitle: 'ABOUT ARG STYLE',
    heroSubtitle: 'Contemporary everyday fashion crafted for Pakistan',
    heroImage: '/catalog/arg-men-sweatshirt.jpg',
    intro: 'ARG STYLE is a modern Pakistani apparel label creating clean, durable everyday clothing for men, women, and youth.',
    sections: [
      {
        heading: 'What We Make',
        paragraphs: [
          'ARG Style designs and produces everyday apparel, outerwear, denim, knitwear, and footwear tailored to real life across Pakistan.',
          'From heavyweight combed cotton tees and signature colorblock sweatshirts to heritage flannel overshirts and suede Chelsea boots, every piece balances crisp tailoring with day-long comfort.',
        ],
        image: '/catalog/arg-boys-flannel-set.jpg',
        imageSide: 'right',
      },
      {
        heading: 'OUR DESIGN PHILOSOPHY',
        paragraphs: [
          'We focus on timeless silhouettes, clean color palettes, and reliable fabrics that hold their shape wash after wash.',
          'Every order is packed directly from our Pakistan fulfillment desk and dispatched nationwide with live courier tracking.',
        ],
        image: '/catalog/arg-youth-tee-white.jpg',
        imageSide: 'left',
      },
    ],
  },
  'our-vision': {
    slug: 'our-vision',
    title: 'Our Vision & Craft',
    metaDescription: 'Discover ARG Style Pakistan vision and commitment to quality everyday fabrics and honest pricing.',
    heroTitle: 'OUR VISION & CRAFT',
    heroSubtitle: 'Quality fabrics, clean tailoring, honest PKR pricing.',
    heroImage: '/catalog/hero-2.jpg',
    sections: [
      {
        heading: 'OUR VISION',
        paragraphs: [
          'To become Pakistan’s most trusted modern wardrobe destination for men, women, and youth — uniting clean contemporary styling with dependable local craftsmanship.',
        ],
      },
      {
        heading: 'OUR PROMISE',
        paragraphs: [
          'Fair pricing in Pakistani Rupees, transparent Cash on Delivery and digital payment options, fast nationwide delivery via TCS, Leopards, and PostEx, and effortless 14-day size exchanges.',
        ],
      },
    ],
  },
  'customer-service': {
    slug: 'customer-service',
    title: 'Customer Service',
    metaDescription: 'Contact ARG Style Pakistan Customer Service for orders, sizing help, delivery tracking, or retail partnerships.',
    heroTitle: 'CONTACT US',
    heroSubtitle: 'Our Pakistan support team is ready to help with orders, sizing, and deliveries.',
    heroImage: '/catalog/hero-2.jpg',
    formType: 'contact',
    sections: [
      {
        heading: 'Customer Care Desk (Pakistan)',
        paragraphs: [
          'Reach out anytime for order assistance, sizing guidance, exchange requests, or wholesale inquiries.',
          'Support Hours: Monday to Saturday, 10:00 AM – 7:00 PM (PKT)',
          'Phone / WhatsApp: +92 314 591 0161  |  Email: support@argstyle.com',
          'We aim to reply to every message within 24 hours.',
        ],
      },
    ],
  },
  faq: {
    slug: 'faq',
    title: 'FAQ',
    metaDescription: 'Frequently asked questions about ARG Style Pakistan ordering, PKR payments, courier delivery, and returns.',
    heroTitle: 'FREQUENTLY ASKED QUESTIONS',
    heroImage: '/catalog/hero-1.jpg',
    sections: [],
    faqItems: [
      {
        category: 'DELIVERY IN PAKISTAN',
        question: 'Which cities in Pakistan do you deliver to?',
        answer:
          'We deliver nationwide across Pakistan — including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, Gujranwala, Hyderabad, Bahawalpur, and all major towns serviced by TCS, Leopards, and PostEx.',
      },
      {
        category: 'DELIVERY IN PAKISTAN',
        question: 'How much are delivery charges and how long does shipping take?',
        answer:
          'Standard tracked delivery across Pakistan is Rs. 250 and is completely FREE on orders over Rs. 5,000. Express courier delivery is Rs. 450. Orders arrive within 2–4 business days in major cities and 3–5 business days in remote areas.',
      },
      {
        category: 'PAYMENTS',
        question: 'What payment methods are accepted?',
        answer:
          'We accept Cash on Delivery (COD) nationwide, JazzCash, Easypaisa, Visa & Mastercard debit/credit cards, and Raast / Direct Bank Transfer (IBAN).',
      },
      {
        category: 'ORDERS & TRACKING',
        question: 'How do I track my order?',
        answer:
          'Visit our Track Order page (/track-order) and enter your Order Reference (e.g., ARG-123456) along with your phone number or email, or sign in to your ARG Style account to view live dispatch status and courier tracking details.',
      },
      {
        category: 'EXCHANGES & RETURNS',
        question: 'How do size exchanges and returns work?',
        answer:
          'Unused items in original packaging with tags intact can be exchanged or returned within 14 days of delivery anywhere in Pakistan. Contact support@argstyle.com or WhatsApp us with your order number to initiate a quick exchange.',
      },
    ],
  },
  'shipping-and-delivery': {
    slug: 'shipping-and-delivery',
    title: 'Shipping and Delivery (Pakistan)',
    metaDescription: 'Nationwide delivery rates, timelines, and courier partners for ARG Style Pakistan.',
    heroTitle: 'SHIPPING & DELIVERY',
    heroImage: '/catalog/hero-1.jpg',
    sections: [
      {
        heading: 'Nationwide Pakistan Delivery',
        paragraphs: [
          'ARG Style ships exclusively within Pakistan using leading tracked couriers including TCS, Leopards Courier, PostEx, and Trax.',
          'Orders placed before 2:00 PM PKT (Monday–Saturday) are typically dispatched the same or next business day. Delivery takes 2–3 business days in major cities (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan) and 3–5 business days across other cities and towns.',
        ],
      },
      {
        heading: 'Delivery Charges (PKR)',
        paragraphs: [
          'Standard Tracked Delivery: Rs. 250 nationwide — FREE on all orders of Rs. 5,000 or more.',
          'Express Priority Courier: Rs. 450 nationwide for priority dispatch.',
        ],
      },
      {
        heading: 'Order Verification & COD',
        paragraphs: [
          'For first-time Cash on Delivery orders, our team may confirm your address via SMS or WhatsApp before handover to our courier partner to ensure smooth doorstep delivery.',
        ],
      },
    ],
  },
  'return-and-exchange': {
    slug: 'return-and-exchange',
    title: 'Returns & Exchanges',
    metaDescription: 'Easy 14-day return and size exchange policy for ARG Style Pakistan.',
    heroTitle: 'RETURNS & EXCHANGES',
    heroImage: '/catalog/hero-2.jpg',
    sections: [
      {
        heading: '14-Day Easy Exchange & Return Policy',
        paragraphs: [
          'We gladly accept size exchanges and returns within 14 days of parcel delivery across Pakistan. Items must be unworn, unwashed, and returned in original packaging with all tags attached.',
        ],
      },
      {
        heading: 'How to Request an Exchange or Return',
        paragraphs: ['Follow three quick steps:'],
        bullets: [
          '1. Contact us at support@argstyle.com or WhatsApp +92 314 591 0161 with your Order Number (e.g. ARG-XXXXXX).',
          '2. Pack the unworn item securely in its original packaging.',
          '3. Send the parcel via TCS/Leopards/PostEx to our Faisalabad/Lahore dispatch hub — once received, your replacement size or bank/JazzCash/Easypaisa refund is processed within 5 working days.',
        ],
      },
    ],
  },
  wholesale: {
    slug: 'wholesale',
    title: 'Become a Retail Partner',
    metaDescription: 'Stock ARG Style in your retail store or boutique in Pakistan.',
    heroTitle: 'RETAIL PARTNERSHIPS',
    heroSubtitle: 'Interested in stocking ARG Style in your store in Pakistan?',
    heroImage: '/catalog/hero-3.jpg',
    formType: 'wholesale',
    sections: [
      {
        heading: 'Partner With ARG Style',
        paragraphs: [
          'We collaborate with select multi-brand stores and lifestyle boutiques across Pakistan. Submit your store details and city below to receive our seasonal PKR wholesale catalog.',
        ],
      },
    ],
  },
  'term-and-conditions': {
    slug: 'term-and-conditions',
    title: 'Terms and Conditions',
    metaDescription: 'Terms and conditions for shopping at ARG Style Pakistan.',
    heroTitle: 'TERMS & CONDITIONS',
    sections: [
      {
        heading: '1. ABOUT ARG STYLE PAKISTAN',
        paragraphs: [
          'argstyle.com is operated in Pakistan by ARG Style. Contact our desk at support@argstyle.com or +92 314 591 0161.',
        ],
      },
      {
        heading: '2. PRICES & CURRENCY',
        paragraphs: [
          'All prices are listed in Pakistani Rupees (PKR / Rs.) inclusive of applicable local taxes. Delivery fees are shown clearly before checkout confirmation.',
        ],
      },
      {
        heading: '3. PAYMENTS',
        paragraphs: [
          'We accept Cash on Delivery (COD), JazzCash, Easypaisa, Visa & Mastercard debit/credit cards, and Raast / Direct Bank Transfer within Pakistan.',
        ],
      },
      {
        heading: '4. DELIVERY & RETURNS',
        paragraphs: [
          'Orders ship strictly within Pakistan via TCS, Leopards, PostEx, or Trax. Unworn items may be exchanged or returned within 14 days of delivery.',
        ],
      },
    ],
  },
};

export interface PolicyPageData {
  slug: string;
  title: string;
  updatedAt: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const POLICY_PAGES: Record<string, PolicyPageData> = {
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: [
          'When you create an account or place an order on argstyle.com, we collect your name, email address, Pakistani mobile number, and delivery address solely to process, deliver, and support your orders.',
        ],
      },
      {
        heading: 'Security & Accounts',
        paragraphs: [
          'Account passwords are protected using cryptographic salted hashing and authenticated via HttpOnly encrypted session cookies. We never sell or rent customer data to third parties.',
        ],
      },
      {
        heading: 'Sharing With Couriers & Payment Partners',
        paragraphs: [
          'We share delivery details exclusively with our Pakistan courier partners (such as TCS, Leopards, and PostEx) and payment processors solely to complete your order.',
        ],
      },
    ],
  },
  'refund-policy': {
    slug: 'refund-policy',
    title: 'Refund Policy',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: '14-Day Return & Exchange Window',
        paragraphs: [
          'Unused, unwashed items with original tags intact are eligible for exchange or refund within 14 days of delivery anywhere in Pakistan.',
        ],
      },
      {
        heading: 'Refund Processing',
        paragraphs: [
          'Once your return is inspected at our dispatch facility, refunds are issued via Bank Transfer (Raast/IBAN), JazzCash, Easypaisa, or back to your original card within 5–7 working days.',
        ],
      },
    ],
  },
  'terms-of-service': {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'By browsing or placing an order on argstyle.com, you agree to these Terms of Service governing retail sales within Pakistan.',
        ],
      },
      {
        heading: 'Pricing & Stock Availability',
        paragraphs: [
          'All products are priced in Pakistani Rupees (PKR). We reserve the right to update seasonal availability and prices without prior notice.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For any questions, email support@argstyle.com.'],
      },
    ],
  },
};
