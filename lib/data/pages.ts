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
  showSustainabilityBadges?: boolean;
  formType?: 'contact' | 'wholesale' | 'withdrawal';
  faqItems?: FaqItem[];
  recallDetails?: {
    productName: string;
    itemNumber: string;
    batchNumber: string;
    salesPeriod: string;
    reason: string;
    actionSteps: string[];
  };
}

export const EDITORIAL_PAGES: Record<string, EditorialPageData> = {
  'about-us': {
    slug: 'about-us',
    title: 'About Us',
    metaDescription: 'Meet ARG Style — a colorful organic design universe crafted for comfort, durability, and timeless style.',
    heroTitle: 'MEET THE BRAND',
    heroSubtitle: 'A colorful universe for a wonderful life',
    heroImage: '/catalog/hero-1.jpg',
    intro: 'ARG STYLE is a playful and diverse organic design universe crafted for modern families.',
    sections: [
      {
        heading: 'What we do',
        paragraphs: [
          'ARG Style designs and produces high-quality organic textiles, everyday apparel, footwear, and nursery equipment crafted for comfort and longevity.',
          'We craft pure products using natural yarns, all driven by a sustainable mindset — including GOTS-certified organic cotton, mulesing-free merino wool, and non-toxic natural finishes.',
          'Together with parents, we aim to celebrate curiosity, warmth, and effortless movement from the earliest days onward.',
        ],
        image: '/catalog/hero-2.jpg',
        imageSide: 'right',
      },
      {
        heading: 'OUR DESIGN',
        paragraphs: [
          'Our DNA is built on harmonious colors, thoughtful functionality, and total freedom of movement. Every garment is created to feel as wonderful to wear as it looks.',
          'From day one, our focus has been quality over quantity — ensuring enduring relevance, heirloom stitching, and timeless silhouettes meant to be loved and passed down.',
          'We put care and craft into every stage, from fiber selection and textile weaving to responsible production and global distribution.',
        ],
        image: '/catalog/editorial-1.jpg',
        imageSide: 'left',
      },
      {
        heading: 'WE CELEBRATE DIVERSITY',
        paragraphs: [
          'ARG Style celebrates the diversity of this wonderful world. We believe openness, kindness, and creativity begin with the everyday environments we build for the next generation.',
          'Through vibrant palettes, gentle materials, and honest craftsmanship, we strive to create a colorful universe where every story belongs.',
        ],
        image: '/catalog/hero-3.jpg',
        imageSide: 'right',
      },
    ],
  },
  'our-vision': {
    slug: 'our-vision',
    title: 'Our Vision & Values',
    metaDescription: 'Discover ARG Style vision, mission, and core values centered on diversity, playfulness, and sustainability.',
    heroTitle: 'OUR VISION & VALUES',
    heroSubtitle: 'Quality over quantity. Crafted with heart.',
    heroImage: '/catalog/hero-2.jpg',
    sections: [
      {
        heading: 'OUR VISION',
        paragraphs: [
          'ARG Style aims to be the trusted everyday storyteller families remember warmly — celebrating individuality, lasting craftsmanship, and the beauty of natural textiles.',
          'To explore is to learn, and every collection we design honors unhurried comfort and enduring joy.',
        ],
        image: '/catalog/hero-1.jpg',
        imageSide: 'right',
      },
      {
        heading: 'Our Mission',
        paragraphs: [
          'We want to make everyday wardrobes more colorful, more breathable, more durable, and more responsible. We do not merely manufacture garments and equipment — we create companions for real life.',
          'Every piece from ARG Style carries our commitment to sustainable materials, fair working conditions, and thoughtful Scandinavian-inspired design.',
        ],
        image: '/catalog/editorial-2.jpg',
        imageSide: 'left',
      },
      {
        heading: 'DIVERSITY',
        paragraphs: [
          'We celebrate diversity. Everyone is unique, all are equal. Great design welcomes every personality, style, and story without boundaries.',
        ],
      },
      {
        heading: 'PLAYFULNESS',
        paragraphs: [
          'To play is to learn. That is what we believe in. Our silhouettes give total freedom to climb, stretch, rest, and explore — with zero stiff seams or scratchy fabrics.',
        ],
      },
    ],
  },
  'our-sustainable-choice': {
    slug: 'our-sustainable-choice',
    title: 'Our Sustainable Choice',
    metaDescription: 'Learn about ARG Style GOTS and OCS organic certifications, toxic-free processing, and transparent supply chain.',
    heroTitle: 'OUR SUSTAINABLE CHOICE',
    heroSubtitle: 'OUR PRODUCTS GO THROUGH SEVERAL CRITERIA TO BECOME A GREENER CHOICE FOR US AND FOR YOUR FAMILY.',
    heroImage: '/catalog/hero-3.jpg',
    showSustainabilityBadges: true,
    sections: [
      {
        heading: 'OUR PROMISE',
        paragraphs: [
          'Sustainability sits at the core of ARG Style. We maintain complete transparency across our value chain — from raw organic fiber cultivation and dyeing to final garment inspection.',
          'On every product page, our clear sustainability icons indicate verified attributes such as pure organic fibers, breathable weave, flexibility, and non-toxic chemical standards.',
        ],
      },
      {
        heading: 'Oh, my GOTS!',
        paragraphs: [
          'We partner with GOTS (Global Organic Textile Standard) and OCS certified manufacturing facilities so every organic piece meets strict global environmental and social criteria.',
        ],
        bullets: [
          'Strict environmental impact controls across every stage of textile production',
          'Closed-loop wastewater treatment and zero hazardous heavy metals or azo dyes',
          'Rigorous finished-product durability, colorfastness, and shrinkage testing',
          'Fair wages and safe workplaces aligned with International Labour Organization (ILO) standards',
        ],
      },
      {
        heading: 'Due Diligence for Sustainability',
        paragraphs: [
          'Certification means higher accountability at every link of our supply chain — from organic cotton seed to the finished garment delivered to your doorstep.',
          'Every partner mill is audited regularly by independent third-party inspectors to uphold ethical craftsmanship and full lot-level traceability.',
        ],
      },
      {
        heading: '100% organic cotton.',
        paragraphs: [
          'Organic cotton is cultivated without synthetic pesticides or genetically modified seeds, using significantly less water while keeping soil ecosystems healthy and fabric naturally soft against sensitive skin.',
        ],
      },
    ],
  },
  'to-the-child': {
    slug: 'to-the-child',
    title: 'To The Child',
    metaDescription: 'A heartfelt letter from ARG Style celebrating curiosity, creativity, and a colorful world.',
    heroTitle: 'TO THE CHILD',
    heroImage: '/catalog/hero-1.jpg',
    sections: [
      {
        heading: 'DEAR CHILD OF THIS COLORFUL WORLD.',
        paragraphs: [
          'You are born curious. Created to explore. You arrive without prejudice, full of wonder, and ready to turn every ordinary afternoon into an adventure.',
          'Soon your own colorful personality shines through — the first time you pick up a crayon, build a blanket fort, or choose your favorite bright knit sweater all by yourself.',
          'You belong to the generation that makes the world gentler, kinder, and more playful — knowing that joy and friendship have no borders. No matter where your path takes you, keep that openness and curiosity close to your heart.',
          'Welcome to this beautiful, colorful world.',
          'With warmth — ARG STYLE.',
        ],
      },
    ],
  },
  'customer-service': {
    slug: 'customer-service',
    title: 'Customer Service',
    metaDescription: 'Get in touch with ARG Style Customer Service for orders, sizing help, or wholesale inquiries.',
    heroTitle: 'GET IN TOUCH',
    heroSubtitle: 'We are here to help with orders, sizing, and product care.',
    heroImage: '/catalog/hero-2.jpg',
    formType: 'contact',
    sections: [
      {
        heading: 'Contact us',
        paragraphs: [
          'You are always welcome to reach out if you have questions regarding your order, sizing measurements, shipping status, or organic garment care.',
          'Customer Service Hours: Monday to Friday, 09:00 – 17:00 (PKT / CET Support Desk)',
          'Telephone: +92 314 591 01614  |  Email: support@argstyle.com',
          'We aim to reply to every inquiry within 24 hours on business days. For retail or B2B wholesale partnerships, please visit our Become a Retail Partner page.',
        ],
      },
    ],
  },
  faq: {
    slug: 'faq',
    title: 'FAQ',
    metaDescription: 'Frequently asked questions about ARG Style sizing, washing instructions, orders, shipping, and returns.',
    heroTitle: 'FREQUENTLY ASKED QUESTIONS',
    heroImage: '/catalog/hero-1.jpg',
    sections: [],
    faqItems: [
      {
        category: 'SIZING & FIT',
        question: 'How do I choose the right size?',
        answer:
          'Our size guides are based on body height in centimeters (for example, size 98–104 fits heights around 98–104 cm). All measurements are body guidelines rather than flat garment measurements. When between two sizes, we recommend sizing up for extra growing room.',
      },
      {
        category: 'WASHING & CARE',
        question: 'How should I wash organic cotton and wool garments?',
        answer:
          'Always follow the care label inside your garment. Wash organic cotton inside out at 30°C with mild detergent and similar colors, and avoid bleach or high-heat tumble drying. Wool and merino items should be washed gently on a dedicated wool cycle using wool-safe detergent.',
      },
      {
        category: 'ORDERS',
        question: 'Can I modify or cancel an order after placing it?',
        answer:
          'Once an order is confirmed and sent to our packing queue, we cannot edit individual items. If you need to cancel before dispatch, email support@argstyle.com with subject line "CANCEL ORDER" as soon as possible and our team will assist right away.',
      },
      {
        category: 'ORDERS',
        question: 'Why haven’t I received my order confirmation email?',
        answer:
          'Please check your spam or promotions folder first. If you still cannot locate the confirmation after 15 minutes, verify that the email address entered at checkout had no typo and contact support@argstyle.com with your name.',
      },
      {
        category: 'SHIPPING & DELIVERY',
        question: 'How long does warehouse dispatch and shipping take?',
        answer:
          'Confirmed orders are packed and dispatched from our warehouse within 1–3 business days. As soon as your parcel leaves the warehouse, you receive an email with a live tracking link. Orders over €150 qualify for free standard shipping.',
      },
      {
        category: 'RETURNS',
        question: 'How do returns and exchanges work?',
        answer:
          'We gladly accept unused items in original condition with tags attached within 30 days of delivery. Visit our Return and Exchange page for our simple three-step return process, and refunds are processed back to your original payment method within 8–14 days of warehouse receipt.',
      },
    ],
  },
  'shipping-and-delivery': {
    slug: 'shipping-and-delivery',
    title: 'Shipping and Delivery',
    metaDescription: 'Shipping regions, dispatch timelines, free shipping thresholds, and delivery terms for ARG Style.',
    heroTitle: 'SHIPPING AND DELIVERY',
    heroImage: '/catalog/editorial-1.jpg',
    sections: [
      {
        heading: 'Dispatch & Delivery Times',
        paragraphs: [
          'Orders are carefully packed and dispatched from our fulfillment warehouse within 1–3 business days. Once shipped, you will automatically receive a tracking email so you can follow your parcel door-to-door.',
          'We ship domestically across Pakistan and internationally to the European Union, United Kingdom, Norway, Switzerland, UAE, and North America.',
        ],
      },
      {
        heading: 'Shipping Costs & Free Shipping',
        paragraphs: [
          'To offer fair and transparent rates, shipping fees are calculated accurately at checkout based on destination and parcel weight.',
          'We offer FREE standard shipping on all orders over €150 (or equivalent local currency selected in our store switcher).',
        ],
      },
      {
        heading: 'Taxes, Duties & Cancellations',
        paragraphs: [
          'Orders delivered within eligible tax-inclusive zones display VAT/tax included at checkout. For international shipments outside those zones, local customs duties or import fees may apply upon arrival.',
          'If you wish to cancel an order before it is packed, please contact support@argstyle.com immediately during business hours (Mon–Fri, 09:00–17:00).',
        ],
      },
    ],
  },
  'return-and-exchange': {
    slug: 'return-and-exchange',
    title: 'Return and Exchange',
    metaDescription: 'How to return or exchange an ARG Style order in three simple steps.',
    heroTitle: 'RETURN AND EXCHANGE',
    heroImage: '/catalog/editorial-2.jpg',
    sections: [
      {
        heading: '30-Day Return Policy',
        paragraphs: [
          'If you change your mind about an item, we gladly accept returns within 30 days of receiving your order. Items must be unused, unwashed, and returned in original packaging with all tags attached.',
        ],
      },
      {
        heading: 'How to return an item in three easy steps',
        paragraphs: [
          'Follow these quick steps so our warehouse team can process your refund smoothly:',
        ],
        bullets: [
          '1. Carefully pack the unused item(s) inside their original protective packaging with labels intact.',
          '2. Include your order number, full name, and reason for return (or submit digitally via our Withdrawal Form).',
          '3. Send the parcel via a tracked courier service to our fulfillment hub and keep your postal tracking receipt.',
        ],
      },
      {
        heading: 'Refunds & Exchanges',
        paragraphs: [
          'Returns are inspected and processed within 8 business days of arrival at our warehouse. Approved refunds are automatically issued back to your original payment method within 14 days.',
          'For the fastest size or color exchange, return your original item for a refund and place a fresh order for your preferred size.',
        ],
      },
    ],
  },
  wholesale: {
    slug: 'wholesale',
    title: 'Become a Retail Partner',
    metaDescription: 'Partner with ARG Style as an official retail stockist or wholesale distributor.',
    heroTitle: 'INTERESTED IN BECOMING A RESELLER?',
    heroSubtitle: 'Do you want to be a retail partner of ARG Style?',
    heroImage: '/catalog/hero-3.jpg',
    formType: 'wholesale',
    sections: [
      {
        heading: 'Partner With Our Brand',
        paragraphs: [
          'We want to hear from you! We partner with independent boutiques, concept stores, and curated department retailers who share our love for certified organic textiles, color harmony, and responsible production.',
          'Complete the partner inquiry form below with your store name, website, and region — our wholesale desk will follow up with our latest seasonal lookbook and line sheet.',
        ],
      },
    ],
  },
  'term-and-conditions': {
    slug: 'term-and-conditions',
    title: 'Terms and Conditions',
    metaDescription: 'Complete terms and conditions for shopping at ARG Style.',
    heroTitle: 'Terms and Conditions',
    sections: [
      {
        heading: '1. ABOUT US',
        paragraphs: [
          'The argstyle.com storefront is owned and operated by ARG Style. You can contact our customer desk at support@argstyle.com or +92 314 591 01614.',
        ],
      },
      {
        heading: '2. OUR TERMS AND CONDITIONS',
        paragraphs: [
          'These Terms and Conditions govern all orders and purchases made through our online store. Please review them carefully prior to completing checkout.',
        ],
      },
      {
        heading: '3. PRICES AND PAYMENT',
        paragraphs: [
          'Prices are displayed in your selected store currency and include applicable taxes where stated. Shipping charges are displayed transparently before you confirm payment.',
        ],
      },
      {
        heading: '4. MEANS OF PAYMENT',
        paragraphs: [
          'We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, Shop Pay, and regional payment methods supported at Shopify Checkout.',
        ],
      },
      {
        heading: '5. ORDERING GOODS FROM OUR WEBSITE',
        paragraphs: [
          'You must be at least 18 years old (or have legal guardian consent) to place an order. Our webshop operates 24/7 with occasional scheduled maintenance windows.',
        ],
      },
      {
        heading: '6. DELIVERY',
        paragraphs: [
          'Orders are delivered to the address entered at checkout within 1–3 business days of dispatch plus carrier transit time.',
        ],
      },
      {
        heading: '7. RIGHT OF WITHDRAWAL',
        paragraphs: [
          'Consumers may withdraw from a purchase within 14 days without giving any reason, and may return unused goods within our extended 30-day return window.',
        ],
      },
      {
        heading: '8. DEFECTIVE AND INCORRECT PRODUCTS',
        paragraphs: [
          'If an item arrives damaged or incorrect, contact support@argstyle.com immediately with photos and your order number so we can arrange a prompt replacement or full refund.',
        ],
      },
      {
        heading: '9. RETURNS & REFUNDS',
        paragraphs: [
          'Returned goods must be sent back in original, unused condition. Refunds are processed to the original payment method within 14 days of receiving the returned parcel.',
        ],
      },
      {
        heading: '10. PERSONAL DATA & PRIVACY',
        paragraphs: [
          'We process personal data solely to fulfill orders, provide support, and deliver opted-in newsletters in compliance with our Privacy Policy.',
        ],
      },
      {
        heading: '11. CONTACT INFORMATION',
        paragraphs: [
          'ARG Style Operations — Email: support@argstyle.com | Phone: +92 314 591 01614 | Web: https://www.argstyle.com',
        ],
      },
    ],
  },
  'eu-withdrawal-form': {
    slug: 'eu-withdrawal-form',
    title: 'Withdrawal Form',
    metaDescription: 'Submit an official order withdrawal request to ARG Style.',
    heroTitle: 'Withdrawal form',
    formType: 'withdrawal',
    sections: [
      {
        heading: 'Your details',
        paragraphs: [
          'Please enter your email address and order number below to register an official contract withdrawal under consumer protection guidelines. Our customer desk will match your order and send a confirmation email.',
        ],
      },
    ],
  },
  'product-recall-oct-25': {
    slug: 'product-recall-oct-25',
    title: "PRODUCT RECALL - OCT '25",
    metaDescription: 'Product safety and quality notice from ARG Style.',
    heroTitle: "PRODUCT RECALL - OCT '25",
    sections: [
      {
        heading: 'IMPORTANT SAFETY INFORMATION',
        paragraphs: [
          'Consumer safety is our highest priority at ARG Style. We continuously inspect our organic garments and nursery products against strict European and international child safety standards.',
          'Whenever a voluntary safety notice or quality recall is issued for a specific batch, full product identification details, lot numbers, and complimentary refund instructions are published on this page.',
        ],
      },
    ],
    recallDetails: {
      productName: 'Merino Classic Rib Leggings w. Drawstrings (Archival Notice)',
      itemNumber: 'ARG-224-02-170',
      batchNumber: 'PO-1068 (Archived Batch)',
      salesPeriod: '01/09/2025 – 15/11/2025',
      reason:
        'Cord/drawstring length variance identified during routine post-market compliance review. Current Autumn/Winter ’26 collections use encased elastic waistbands with zero drawstrings.',
      actionSteps: [
        'Stop using any garment matching item number ARG-224-02-170 / Batch PO-1068.',
        'Contact support@argstyle.com with a photo of the care label and batch code.',
        'Receive a 100% refund or store credit with prepaid return shipping.',
      ],
    },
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
    title: 'Privacy policy',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: 'Collecting Personal Information',
        paragraphs: [
          'This Privacy Policy describes how argstyle.com (the "Site" or "we") collects, uses, and discloses your Personal Information when you visit or make a purchase from the Site.',
          'When you visit the Site, we collect necessary device information (browser version, time zone, cart session) and order information (name, shipping address, billing details, email, and phone number) solely to process and deliver your order.',
        ],
      },
      {
        heading: 'Sharing Personal Information',
        paragraphs: [
          'We share your Order Information only with essential service partners that help us fulfill your contract, including Shopify for secure checkout processing and our tracked shipping carriers.',
          'We never sell your personal information to third-party data brokers.',
        ],
      },
      {
        heading: 'Using Personal Information & Retention',
        paragraphs: [
          'We use your information to offer products for sale, process payments, arrange shipping, send order confirmations, and keep you updated on seasonal collections if you opt into our newsletter.',
          'We retain your order records for statutory accounting obligations unless you request erasure.',
        ],
      },
      {
        heading: 'Your Rights (GDPR & Global Privacy)',
        paragraphs: [
          'You have the right to access, correct, export, or request deletion of the personal data we hold about you. Contact support@argstyle.com to exercise any privacy right.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'We use strictly necessary cookies and local storage to remember your shopping cart items, currency selection, and recently viewed products.',
        ],
      },
    ],
  },
  'refund-policy': {
    slug: 'refund-policy',
    title: 'Refund policy',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: 'Return Eligibility',
        paragraphs: [
          'We offer a 14-day statutory withdrawal period and a 30-day return window after receiving your item. To be eligible for a return, your item must be unworn, unwashed, with tags attached, and in its original packaging.',
        ],
      },
      {
        heading: 'Damages and Issues',
        paragraphs: [
          'Please inspect your order upon arrival and contact support@argstyle.com immediately if an item is defective, damaged, or incorrect so we can evaluate and make it right immediately.',
        ],
      },
      {
        heading: 'Exceptions & Non-Returnable Items',
        paragraphs: [
          'Personalized/custom-made orders, gift cards, and items returned with damaged product boxes or missing hygiene seals cannot be accepted for return.',
        ],
      },
      {
        heading: 'Exchanges & Refunds',
        paragraphs: [
          'Once your return is received and inspected at our warehouse, we notify you by email. Approved refunds are automatically issued to your original payment method within 8–14 business days.',
        ],
      },
    ],
  },
  'terms-of-service': {
    slug: 'terms-of-service',
    title: 'Terms of service',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'This website is operated by ARG Style. Throughout the site, the terms "we", "us", and "our" refer to ARG Style. By visiting our site or purchasing from us, you agree to be bound by these Terms of Service.',
        ],
      },
      {
        heading: 'Online Store Terms',
        paragraphs: [
          'Our store is powered by Shopify e-commerce infrastructure. You may not use our products or website for any illegal or unauthorized purpose or violate any laws in your jurisdiction.',
        ],
      },
      {
        heading: 'Products, Pricing & Availability',
        paragraphs: [
          'We make every effort to display product colors and organic fabric textures as accurately as possible. Prices and seasonal availability are subject to change without notice.',
        ],
      },
      {
        heading: 'Contact Information',
        paragraphs: [
          'Questions about the Terms of Service should be sent to us at support@argstyle.com.',
        ],
      },
    ],
  },
};
