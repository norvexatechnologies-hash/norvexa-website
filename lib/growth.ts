// Long-form SEO landing pages: Kochi pages, marketing services and the WhatsApp chatbot page.
// Prices come from the base ranges in components/AppCostCalculator.tsx (USD x 88, rounded),
// for a small, custom-designed project before add-on features. Keep the two in step.
import type { Offering } from './content';

const KOCHI_STEPS: [string, string][] = [
  ["Meet", "A free 30-minute call or a visit to our Infopark office to understand the goal."],
  ["Scope", "A written scope, fixed quote and timeline within a week."],
  ["Design", "Clickable designs you approve before any code is written."],
  ["Build", "Two-week sprints with a working demo at the end of each."],
  ["Launch & support", "Go-live, training and a support plan with agreed response times."],
];

const PRICE_NOTE = "Ranges are the base figures from our cost calculator for a small project with custom design. Features such as payments, integrations, multiple languages or AI add to them, and a larger scope costs more. Every project gets a fixed written quote before work starts.";

/* ------------------------------------------------------------------ */
/* KOCHI PAGES  (/kochi/<slug>/)                                         */
/* ------------------------------------------------------------------ */
export const KOCHI_PAGES: Offering[] = [
  {
    slug: "software-development-company",
    title: "Software Development in Kochi",
    short: "A software development company at Infopark, Kochi, building custom software, web platforms, mobile apps and AI for businesses in Kerala and abroad.",
    metaTitle: "Software Development Company in Kochi, Infopark",
    metaDescription: "Norvexa is a software development company at Infopark, Kakkanad, Kochi. Custom software, web and mobile apps and AI automation, with fixed quotes and local support.",
    h1: "Software development company in Kochi, at Infopark.",
    intro: [
      "Norvexa Technologies is a software development company based at Infopark Phase I in Kakkanad, Kochi. We design, build and support custom software for businesses in Kochi and across Kerala, and for clients in the UAE, the UK, Europe and the USA through our group offices.",
      "Most of our clients come to us with a process that has outgrown spreadsheets, WhatsApp groups or an old system nobody wants to touch. We turn that into reliable software your team actually uses: web platforms, mobile apps, internal tools and, where it pays off, AI that takes routine work off people's desks.",
    ],
    includes: [
      ["Custom business software", "ERP add-ons, portals, dashboards and internal tools built around how you work."],
      ["Web platforms", "Customer portals, booking systems, marketplaces and SaaS products."],
      ["Mobile apps", "Android and iOS apps with Flutter, React Native or native code."],
      ["AI and automation", "AI agents, chatbots and document reading connected to your systems."],
      ["Integrations", "Tally, Zoho, SAP, payment gateways, WhatsApp and the tools you already use."],
      ["Support and hosting", "Monitoring, updates and a local team you can call."],
    ],
    benefits: [
      ["A team you can meet", "Our office is at Infopark, so planning sessions can happen face to face."],
      ["Fixed, written quotes", "You know the price and timeline before work starts."],
      ["You own the code", "Source code, data and IP are handed over to you."],
      ["Built for global standards", "The same team delivers for clients in the UAE, UK and Europe."],
    ],
    tech: ["Next.js", "React", "Node.js", "Python", "Flutter", "React Native", "PostgreSQL", "AWS", "Azure", "OpenAI", "Claude"],
    faqs: [
      ["How much does software development cost in Kochi?", "For a small, custom-designed project, a business website starts around ₹1.1 to 2.6 lakh, a web app or customer portal around ₹7 to 19 lakh and a mobile app around ₹7.9 to 21 lakh. Features, integrations and scope change the figure, and we always give a fixed quote first."],
      ["Where is your office in Kochi?", "TBC, 8th Floor, Vismaya, Infopark Phase I, Infopark Road, Kakkanad, Kochi 682042. You are welcome to visit by appointment."],
      ["Do you only work with companies in Kochi?", "No. We work with businesses across Kerala, including Thrissur and Kozhikode, and with clients in the Gulf, the UK, Europe and the USA."],
      ["How long does a typical project take?", "A business website takes 3 to 5 weeks, a web app 10 to 16 weeks and a mobile app 10 to 18 weeks, depending on scope."],
      ["Can you take over software another company built?", "Yes. We start with a code and security review, then fix the urgent issues before adding new features."],
      ["Who owns the software once it is built?", "You do. We hand over the source code, documentation and all accounts in your company's name."],
    ],
    related: ["custom-software-development", "saas-development", "ai-agents"],
    icon: "custom",
    extra: {
      local: true,
      cases: ["spot-it-now", "topaz-academy", "thakkalies"],
      links: [
        { label: "App development company in Kochi", href: "/kochi/app-development-company/" },
        { label: "AI development company in Kochi", href: "/kochi/ai-development-company/" },
      ],
      process: KOCHI_STEPS,
      sections: [
        { h: "Why businesses in Kochi choose Norvexa", p: [
          "Kochi has hundreds of IT companies, and many of them are good. What makes us different is how we work: one senior team owns your project from the first meeting to support after launch, every quote is fixed and written, and we build with the same modern stack we use for international clients.",
          "Being at Infopark also means we are a short drive from Kakkanad, Edappally, Kaloor, Vyttila and the city centre. For most Kochi clients the first planning workshop happens in person, which saves weeks of back-and-forth over email.",
        ] },
        { h: "What we build for Kerala businesses", list: [
          ["Retail and distribution", "Order apps for dealers, stock and dispatch tracking, and Tally-linked billing."],
          ["Education and training", "Learning apps, admissions portals and fee collection, like the white-label LMS we built for Topaz Academy in Kochi."],
          ["Healthcare", "Appointment booking, patient portals and reminders over WhatsApp."],
          ["Food and grocery", "Multi-vendor delivery apps such as Thakkalies, with customer, vendor and admin apps."],
          ["Exporters and manufacturers", "B2B catalogues, quotation tools and dashboards for overseas buyers."],
          ["Professional services", "Client portals, document workflows and AI that reads invoices and forms."],
        ] },
        { h: "Custom software or an off-the-shelf tool?", p: [
          "We will tell you honestly if an existing product fits. If Zoho, Odoo or a Shopify store solves the problem, you should use it, and we can set it up and connect it. Custom software makes sense when your process is what sets you apart, when you are paying for several tools that do not talk to each other, or when you want to sell the software as a product yourself.",
          "Where a mix is best, we build only the missing piece and integrate it with the tools you already pay for.",
        ] },
      ],
      pricing: {
        h: "Software development cost in Kochi",
        intro: "Typical starting budgets and timelines for projects we deliver from Kochi:",
        rows: [
          ["Business website", "₹1.1 – 2.6 lakh", "3 – 5 weeks"],
          ["E-commerce store", "₹3.1 – 7.9 lakh", "6 – 10 weeks"],
          ["Web app or customer portal", "₹7 – 19 lakh", "10 – 16 weeks"],
          ["Mobile app (Android + iOS)", "₹7.9 – 21 lakh", "10 – 18 weeks"],
          ["AI agent or process automation", "₹6.2 – 18 lakh", "8 – 14 weeks"],
          ["SaaS product (MVP)", "₹13 – 35 lakh", "12 – 20 weeks"],
        ],
        note: PRICE_NOTE,
      },
    },
  },
  {
    slug: "app-development-company",
    title: "App Development in Kochi",
    short: "Android and iOS app development in Kochi: customer apps, delivery and marketplace apps, learning apps and business apps, built at Infopark.",
    metaTitle: "App Development Company in Kochi, Kerala",
    metaDescription: "Mobile app development company in Kochi. Android and iOS apps with Flutter and React Native, from idea to Play Store and App Store, with fixed quotes. Infopark, Kakkanad.",
    h1: "Mobile app development company in Kochi.",
    intro: [
      "Norvexa builds Android and iOS apps from our office at Infopark, Kochi. We have shipped grocery and delivery marketplaces, local offers apps, learning platforms and consultation apps for businesses in Kochi, Thrissur and across Kerala, as well as for clients in the UK and the Gulf.",
      "An app is only worth building if people keep using it. So we start with the few things your customers or staff must be able to do in seconds, design those screens first, and build the rest around them.",
    ],
    includes: [
      ["Android and iOS apps", "One codebase with Flutter or React Native, or native Kotlin and Swift when needed."],
      ["Delivery and marketplace apps", "Customer, vendor, delivery-partner and admin apps that work together."],
      ["Learning and booking apps", "Video lessons, quizzes, live classes, appointments and payments."],
      ["Admin dashboards", "A web panel to manage orders, users, content and reports."],
      ["Payments and notifications", "Razorpay, PhonePe, Stripe, push notifications and WhatsApp alerts."],
      ["Store launch and updates", "Play Store and App Store submission, plus updates for new OS versions."],
    ],
    benefits: [
      ["Proven in Kerala", "Apps live with Kerala businesses in grocery, education, offers and consultation."],
      ["One team, end to end", "Design, app, backend and admin panel built by the same people."],
      ["Malayalam ready", "Multilingual interfaces in Malayalam, English and Arabic."],
      ["Support after launch", "Bug fixes, OS updates and new features on a clear support plan."],
    ],
    tech: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase", "Node.js", "PostgreSQL", "Razorpay", "Google Maps"],
    faqs: [
      ["How much does it cost to build an app in Kochi?", "A small Android and iOS app with custom design typically starts around ₹7.9 to 21 lakh before add-on features. An Android-only app costs less. You get a fixed quote after a short scoping call."],
      ["How long does app development take?", "Most apps take 10 to 18 weeks from approved design to store launch. A focused first version can be faster."],
      ["Flutter, React Native or native?", "Flutter or React Native suits most business apps and reaches both platforms from one codebase. We recommend native code for heavy device features or maximum performance."],
      ["Will you publish the app on the Play Store and App Store?", "Yes. We prepare the listings, handle review feedback and publish under your company's developer accounts."],
      ["Can the app support Malayalam?", "Yes. We build multilingual apps, including Malayalam and Arabic, with the right fonts and layout."],
      ["Do you build the admin panel too?", "Yes. Every app we build comes with a web admin panel for your team."],
      ["Can I meet the team?", "Yes. Our office is at Infopark Phase I, Kakkanad, and we are happy to meet in person."],
    ],
    related: ["mobile-app-development", "ui-ux-design", "ecommerce-development"],
    icon: "mobile",
    extra: {
      local: true,
      cases: ["thakkalies", "bumperpick", "topaz-academy", "panjamadam-astrology"],
      links: [
        { label: "Software development company in Kochi", href: "/kochi/software-development-company/" },
        { label: "App cost calculator", href: "/app-cost-calculator/" },
      ],
      process: KOCHI_STEPS,
      sections: [
        { h: "Apps we have built for Kerala businesses", p: [
          "Thakkalies is a grocery and food marketplace with separate customer and vendor apps, built in Flutter for Android and iOS. Bumperpick, from Thrissur, connects shoppers with local offers and events using geo-location. Topaz Academy in Kochi runs its courses on a white-label learning app we built, and Panjamadam Astrology takes consultation bookings through a multilingual Android app.",
          "Each of these started with the same question: what is the one thing a user must be able to do quickly? Getting that right first is why people come back to an app.",
        ] },
        { h: "What makes an app succeed after launch", list: [
          ["Speed", "Screens that load fast on mid-range Android phones and patchy mobile data."],
          ["Simple sign-up", "OTP login with a phone number instead of long forms."],
          ["Notifications that matter", "Order updates and reminders, not spam that gets the app uninstalled."],
          ["An admin panel your team likes", "If staff can update content and handle orders easily, the app stays fresh."],
          ["Analytics from day one", "Firebase or similar, so you can see where users drop off and fix it."],
        ] },
        { h: "Do you need an app, or a website first?", p: [
          "Not every business needs an app on day one. If customers will use you once or twice a year, a fast mobile website is cheaper and easier to find on Google. An app makes sense when people use your service every week, when you need notifications, offline use, location or the camera, or when a vendor or delivery team must work from their phones.",
          "We will give you a straight answer in the first call, even if it means a smaller project for us.",
        ] },
      ],
      pricing: {
        h: "App development cost in Kochi",
        intro: "Typical starting budgets and timelines for apps we build:",
        rows: [
          ["Mobile app (Android + iOS)", "₹7.9 – 21 lakh", "10 – 18 weeks"],
          ["Android-only app", "About 30% less than both platforms", "8 – 14 weeks"],
          ["Delivery or marketplace app (customer + vendor + admin)", "Quoted on scope", "14 – 22 weeks"],
          ["Web app or customer portal", "₹7 – 19 lakh", "10 – 16 weeks"],
        ],
        note: PRICE_NOTE,
      },
    },
  },
  {
    slug: "web-development-company",
    title: "Web Development in Kochi",
    short: "Website design and web development in Kochi: fast, search-friendly business websites, e-commerce stores and web apps, built at Infopark.",
    metaTitle: "Web Development Company in Kochi | Website Design",
    metaDescription: "Web development and website design company in Kochi. Fast, SEO-ready business websites, e-commerce stores and web apps from ₹1.1 lakh, with fixed quotes. Infopark, Kakkanad.",
    h1: "Web development and website design in Kochi.",
    intro: [
      "Norvexa designs and builds websites and web applications from Infopark, Kochi. We make business websites that load fast, rank on Google and turn visitors into enquiries, plus online stores and web apps for companies that need more than a brochure.",
      "Our websites are built for clients in Kochi and Kerala and for businesses in the UAE, Oman, Kuwait, the UK and Australia. The same standards apply to every one: a clean design, fast loading on mobile, solid technical SEO and an easy way for customers to contact you, including WhatsApp.",
    ],
    includes: [
      ["Business websites", "Custom-designed sites that explain what you do and win enquiries."],
      ["E-commerce stores", "Shopify, WooCommerce or custom stores with Indian payment gateways."],
      ["Web apps and portals", "Booking systems, customer portals, directories and dashboards."],
      ["SEO-ready build", "Fast pages, clean structure, schema markup and Google Search Console setup."],
      ["Content and copy", "Help writing service pages that customers and Google understand."],
      ["Hosting and care", "Secure hosting, backups, updates and small changes each month."],
    ],
    benefits: [
      ["Fast on mobile", "Most of your visitors are on phones, so we build and test for them first."],
      ["Found on Google", "Technical SEO is part of every build, not an extra."],
      ["Easy to update", "Edit text, images and pages yourself without calling a developer."],
      ["Built to convert", "Clear calls to action, enquiry forms and WhatsApp buttons."],
    ],
    tech: ["Next.js", "React", "WordPress", "Shopify", "WooCommerce", "Node.js", "Tailwind CSS", "Vercel", "AWS"],
    faqs: [
      ["How much does a website cost in Kochi?", "A custom-designed business website typically costs ₹1.1 to 2.6 lakh, and an e-commerce store ₹3.1 to 7.9 lakh, depending on the number of pages, products and features. Template-based sites cost less."],
      ["How long does it take to build a website?", "A business website takes 3 to 5 weeks. An online store takes 6 to 10 weeks."],
      ["Will my website rank on Google?", "Every site we build is technically ready for search: fast, mobile-friendly and properly structured. Ranking for competitive searches also needs good content and links over time, which our SEO team can help with."],
      ["WordPress or a custom website?", "WordPress suits content-heavy sites that a team edits often. A custom Next.js site is faster and more secure, and suits businesses that want the best performance. We recommend based on your needs."],
      ["Can you redesign my existing website?", "Yes. We keep what works, carry over your Google rankings with proper redirects, and rebuild the rest."],
      ["Do you provide hosting and maintenance?", "Yes, with monthly care plans covering hosting, backups, security updates and small content changes."],
    ],
    related: ["web-development", "ecommerce-development", "ui-ux-design"],
    icon: "web",
    extra: {
      local: true,
      cases: ["beehive-trading", "gh-physiocare", "sohar-services", "eduwings-kuwait"],
      links: [
        { label: "SEO services in Kochi", href: "/services/seo/" },
        { label: "Software development company in Kochi", href: "/kochi/software-development-company/" },
      ],
      process: KOCHI_STEPS,
      sections: [
        { h: "A website that brings in enquiries", p: [
          "A good-looking website that nobody finds, or that visitors leave after five seconds, does not help your business. We plan each site around the searches your customers make and the questions they ask before they call you, then design pages that answer them clearly.",
          "That is why our sites for Beehive Trading in Abu Dhabi and Sohar Services in Oman put local search, product availability and a WhatsApp button at the centre, and why GH PhysioCare in the UK leads with a simple booking journey.",
        ] },
        { h: "What every Norvexa website includes", list: [
          ["Mobile-first design", "Designed and tested on phones before desktops."],
          ["Speed", "Optimised images, modern code and good hosting for fast loading."],
          ["Technical SEO", "Titles, descriptions, headings, sitemap, schema and Search Console."],
          ["Lead capture", "Enquiry forms, click-to-call, WhatsApp chat and analytics tracking."],
          ["Security", "HTTPS, regular updates and daily backups."],
          ["Handover", "Admin training and all accounts in your name."],
        ] },
        { h: "Website design for Kochi and Gulf markets", p: [
          "Many Kerala businesses sell to customers in the Gulf as well as at home. We build multilingual sites in English, Arabic and Malayalam, show prices in more than one currency where needed, and set up the site so it can rank in both India and the UAE.",
        ] },
      ],
      pricing: {
        h: "Website cost in Kochi",
        intro: "Typical starting budgets and timelines:",
        rows: [
          ["Business website", "₹1.1 – 2.6 lakh", "3 – 5 weeks"],
          ["E-commerce store", "₹3.1 – 7.9 lakh", "6 – 10 weeks"],
          ["Web app or customer portal", "₹7 – 19 lakh", "10 – 16 weeks"],
        ],
        note: PRICE_NOTE,
      },
    },
  },
  {
    slug: "ai-development-company",
    title: "AI Development in Kochi",
    short: "An AI development company in Kochi building AI agents, chatbots, WhatsApp assistants and automation for businesses in Kerala and worldwide.",
    metaTitle: "AI Development Company in Kochi, Kerala",
    metaDescription: "AI development company at Infopark, Kochi. AI agents, chatbots, WhatsApp assistants, document AI and automation built around your systems, with human approval.",
    h1: "AI development company in Kochi.",
    intro: [
      "Norvexa is an AI development company at Infopark, Kochi. We build AI agents, company assistants, chatbots and automation that do real work inside a business: reading invoices, answering customer questions on WhatsApp, preparing quotes, updating the CRM and producing reports.",
      "We work with businesses in Kerala and with clients in the UAE, the UK, Europe and the USA. Every system we build runs on your own cloud or servers, connects to the tools you already use, and keeps a person in charge of every decision that matters.",
    ],
    includes: [
      ["AI agents", "Software that runs a process end to end, such as invoice matching or lead follow-up."],
      ["WhatsApp and website chatbots", "Assistants that answer questions, take bookings and qualify leads in English and Malayalam."],
      ["Company assistant", "A secure ChatGPT-style workspace connected to your documents and data."],
      ["Document AI", "Read invoices, purchase orders, forms and contracts into your systems."],
      ["AI audit", "A structured review that shows where AI will pay off first."],
      ["Integrations", "Tally, Zoho, Salesforce, HubSpot, SAP, Google Workspace and Microsoft 365."],
    ],
    benefits: [
      ["Practical, not hype", "We start with routine, high-volume work where AI is reliable today."],
      ["Your data stays yours", "Deployed on your cloud with role-based access and audit logs."],
      ["Model-agnostic", "OpenAI, Claude, Gemini or open-source models, whichever your company approves."],
      ["A local team", "Plan and review the work in person at Infopark."],
    ],
    tech: ["OpenAI", "Claude", "Gemini", "Llama", "LangChain", "Python", "Pinecone", "PostgreSQL", "AWS", "Azure"],
    faqs: [
      ["What does an AI development company in Kochi do?", "We design and build AI systems for businesses: agents that automate processes, chatbots and WhatsApp assistants, document reading, and internal assistants connected to company data."],
      ["How much does AI development cost?", "A chatbot or WhatsApp assistant typically starts around ₹4.4 to 13 lakh and an AI agent around ₹6.2 to 18 lakh, depending on integrations and scope. An AI audit is the best first step if you are not sure where to start."],
      ["Where should a business start with AI?", "With routine, high-volume work: data entry, matching, triage, follow-ups and reporting. These pay back fastest and build trust for bigger projects."],
      ["Is our data safe?", "Yes. We deploy on your own infrastructure, use enterprise AI agreements that do not train on your data, and log every action."],
      ["Can the chatbot speak Malayalam?", "Yes. Modern AI models handle Malayalam and Manglish well, and we test answers with your team before launch."],
      ["Will AI replace our staff?", "Our systems take routine work off people so they can focus on customers and decisions. A person approves anything important."],
    ],
    related: ["ai-agents", "company-assistant", "ai-audit"],
    icon: "ai",
    extra: {
      local: true,
      links: [
        { label: "WhatsApp chatbot development", href: "/ai-solutions/whatsapp-chatbot/" },
        { label: "AI use cases by department", href: "/ai-use-cases/" },
      ],
      process: [
        ["AI audit", "Map processes, systems and data; score each AI opportunity."],
        ["Pilot", "Build one high-value use case and test it with your team."],
        ["Integrate", "Connect it to your CRM, ERP, email and WhatsApp."],
        ["Roll out", "Train staff, set approvals and go live."],
        ["Improve", "Measure hours saved and accuracy, then expand."],
      ],
      sections: [
        { h: "Where AI pays off first for Kerala businesses", list: [
          ["Customer enquiries", "A WhatsApp assistant that answers common questions, shares prices and books appointments around the clock."],
          ["Accounts", "Reading supplier invoices, matching them to purchase orders and preparing Tally entries for approval."],
          ["Sales", "Following up leads, drafting quotations and updating the CRM after every call."],
          ["Operations", "Turning emails and PDFs into orders, and flagging delays before customers notice."],
          ["Management reporting", "A weekly summary of sales, collections and open issues, written in plain language."],
        ] },
        { h: "How we keep AI reliable", p: [
          "AI makes mistakes when it is asked to guess. We design every system so it works from your own data, shows where each answer came from, and hands anything uncertain to a person. Actions such as sending a payment, an email to a customer or a change in your accounts wait for human approval.",
          "Every step is logged, so you can see what the AI read, what it did and who approved it. That is what makes it safe to use in real business processes.",
        ] },
        { h: "Why work with a Kochi AI company", p: [
          "AI projects go best when the builders understand the business. Being at Infopark means we can sit with your team, watch how the work actually happens and shape the system around it. And because we also deliver for clients in the Gulf, the UK and Europe, you get the same security and engineering standards those markets expect.",
        ] },
      ],
      pricing: {
        h: "AI development cost in Kochi",
        intro: "Typical starting budgets and timelines for AI projects:",
        rows: [
          ["AI chatbot or WhatsApp assistant", "₹4.4 – 13 lakh", "6 – 10 weeks"],
          ["AI agent or process automation", "₹6.2 – 18 lakh", "8 – 14 weeks"],
          ["AI audit and roadmap", "Quoted on company size", "2 – 4 weeks"],
        ],
        note: PRICE_NOTE + " AI model usage is billed by the provider at cost.",
      },
    },
  },
];

/* ------------------------------------------------------------------ */
/* MARKETING SERVICES  (/services/<slug>/)                               */
/* ------------------------------------------------------------------ */
const MKT_STEPS: [string, string][] = [
  ["Audit", "A free review of your website, Google profile, ads and competitors."],
  ["Plan", "Target keywords, audiences, channels and a 90-day plan with clear goals."],
  ["Launch", "Fixes, content, campaigns and tracking go live."],
  ["Optimise", "Weekly changes based on leads and cost, not vanity numbers."],
  ["Report", "A plain-language monthly report on enquiries, sales and spend."],
];

export const MARKETING_SERVICES: Offering[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Digital marketing in Kochi that brings enquiries: SEO, Google Ads, Meta ads, social media and WhatsApp marketing, measured by leads and sales.",
    metaTitle: "Digital Marketing Agency in Kochi, Kerala",
    metaDescription: "Digital marketing agency at Infopark, Kochi. SEO, Google Ads, Facebook and Instagram ads, social media and WhatsApp marketing, reported in leads and sales, not likes.",
    h1: "Digital marketing that brings in enquiries, not just likes.",
    intro: [
      "Norvexa is a digital marketing agency at Infopark, Kochi, run by the same team that builds websites, apps and AI for our clients. That combination matters: we can fix the website, the tracking and the landing page ourselves instead of blaming them for poor results.",
      "We work with businesses in Kochi and across Kerala, and with clients in the UAE, the UK and beyond. Every campaign is set up to measure what actually counts for you: calls, WhatsApp messages, form enquiries, bookings and sales.",
    ],
    includes: [
      ["SEO", "Rank on Google for the searches your customers make, locally and nationally."],
      ["Google Ads", "Search, Performance Max and YouTube campaigns tied to real leads."],
      ["Meta ads", "Facebook and Instagram campaigns with lead forms and WhatsApp click-to-chat."],
      ["Social media management", "A monthly content calendar, design and posting for your brand."],
      ["Google Business Profile", "Optimised profile, posts and a review plan to win the map pack."],
      ["WhatsApp marketing", "Broadcasts, automated replies and follow-ups with the WhatsApp Business API."],
    ],
    benefits: [
      ["Paid on results that matter", "Reports show enquiries and cost per lead, not impressions."],
      ["Web and marketing in one team", "We fix landing pages and tracking ourselves."],
      ["AI-assisted", "We use AI to research, write and test faster, with people checking every word."],
      ["No lock-in", "Ad accounts, pages and data stay in your name."],
    ],
    tech: ["Google Ads", "Google Analytics 4", "Search Console", "Google Business Profile", "Meta Ads Manager", "WhatsApp Business API", "Looker Studio", "Semrush"],
    faqs: [
      ["How much does digital marketing cost in Kochi?", "It depends on which channels you need and how competitive your market is. We quote a fixed monthly management fee after a free audit. Ad spend is paid directly to Google or Meta and is separate from our fee."],
      ["How soon will I see results?", "Ads can bring enquiries within the first two weeks. SEO usually takes three to six months to show strong results, depending on competition."],
      ["Do I need a new website first?", "Not always. We review your current site in the free audit. If it is slow or hard to enquire from, fixing that first makes every rupee of marketing work harder."],
      ["Which is better, Google Ads or Facebook ads?", "Google Ads reaches people who are already searching for what you sell. Facebook and Instagram ads create demand among people who match your customer profile. Most businesses benefit from both, in different proportions."],
      ["Do you sign long contracts?", "No. We work month to month after an initial three-month period that gives campaigns time to settle."],
      ["Who owns the ad accounts?", "You do. We set up or work inside accounts owned by your business."],
    ],
    related: ["seo", "performance-marketing", "web-development"],
    icon: "dx",
    extra: {
      local: true,
      process: MKT_STEPS,
      cases: ["beehive-trading", "sohar-services", "gh-physiocare"],
      links: [
        { label: "Web development company in Kochi", href: "/kochi/web-development-company/" },
        { label: "WhatsApp chatbot development", href: "/ai-solutions/whatsapp-chatbot/" },
      ],
      sections: [
        { h: "Marketing built around how Kerala customers buy", p: [
          "Most customers in Kerala search on Google, check your reviews and photos, and then message you on WhatsApp. So our plans usually start with three things: showing up when people search, looking trustworthy when they check you out, and replying fast when they message.",
          "From there we add the channels that suit your business. A clinic or a restaurant lives on its Google Business Profile and reviews. A training institute or a real estate developer often gets most of its leads from Meta ads. A B2B exporter needs search and LinkedIn. We recommend the mix after looking at your numbers.",
        ] },
        { h: "What you get each month", list: [
          ["A clear plan", "What we will do this month and why, agreed with you."],
          ["Campaign management", "Daily checks on ads, weekly changes to bids, audiences and creatives."],
          ["Content", "Posts, ad creatives, short videos and website content written for your customers."],
          ["Lead tracking", "Every call, form and WhatsApp click counted in Google Analytics and your ad accounts."],
          ["A monthly report", "Enquiries, cost per lead, what worked, what did not and what we will change."],
        ] },
        { h: "Why a tech company for marketing?", p: [
          "Many marketing problems are really website problems: slow pages, broken forms, no tracking, or a landing page that does not match the ad. Because Norvexa builds websites and software, we fix those issues directly. We also use AI tools to research keywords, draft content and test ad variations faster, with a person reviewing everything before it goes out.",
        ] },
      ],
    },
  },
  {
    slug: "seo",
    title: "SEO Services",
    short: "SEO services in Kochi: technical SEO, local SEO, content and link building that get your business found on Google and in AI search.",
    metaTitle: "SEO Company in Kochi | SEO Services in Kerala",
    metaDescription: "SEO company at Infopark, Kochi. Technical SEO, local SEO and Google Business Profile, content and link building, plus visibility in AI search. Free SEO audit.",
    h1: "SEO services that get your business found on Google.",
    intro: [
      "Norvexa provides SEO services from Infopark, Kochi, for businesses in Kerala, across India and in the Gulf. We help you rank for the searches that bring customers, such as \"dentist in Kakkanad\", \"interior designers in Kochi\" or \"software company in Kerala\", and turn that traffic into enquiries.",
      "Because we are also a web development company, we fix technical problems ourselves: page speed, site structure, schema markup and indexing. That is often the fastest win, especially for sites that look fine but that Google struggles to read.",
    ],
    includes: [
      ["SEO audit", "A full technical, content and competitor review with a prioritised plan."],
      ["Technical SEO", "Speed, Core Web Vitals, indexing, redirects, sitemaps and schema markup."],
      ["Local SEO", "Google Business Profile, local pages, citations and reviews for the map pack."],
      ["Keyword research and content", "Service pages and blog posts aimed at searches that convert."],
      ["Link building", "Directory listings, local press, partners and digital PR."],
      ["AI search visibility", "Content and listings that help ChatGPT, Gemini and Google AI answers mention you."],
    ],
    benefits: [
      ["Customers who are already looking", "SEO brings people searching for what you sell right now."],
      ["Compounding results", "Rankings keep bringing leads without paying for every click."],
      ["Fixes, not just reports", "Our developers make the technical changes themselves."],
      ["Transparent progress", "Monthly rankings, traffic and enquiries from Search Console and Analytics."],
    ],
    tech: ["Google Search Console", "Google Analytics 4", "Google Business Profile", "Semrush", "Ahrefs", "Screaming Frog", "PageSpeed Insights", "Schema.org"],
    faqs: [
      ["How long does SEO take to work?", "Technical fixes can lift rankings within weeks. Competitive local searches usually take three to six months, and national ones longer."],
      ["How much do SEO services cost in Kochi?", "We quote a fixed monthly fee after a free audit, based on how many pages and locations you need to rank and how competitive your market is."],
      ["Can you guarantee the first position on Google?", "No honest agency can. We commit to the work, show you the progress every month, and focus on searches that bring enquiries."],
      ["What is local SEO?", "Local SEO helps you appear in the Google map results and local searches, such as \"near me\" searches. It relies on your Google Business Profile, reviews, local pages and consistent listings."],
      ["Do you write the content?", "Yes. Our writers create service pages and articles, and you approve them before they go live."],
      ["Will you work on my existing website?", "Yes, whether it is WordPress, Shopify, Wix or custom code. If the site holds you back, we will tell you what to fix."],
    ],
    related: ["digital-marketing", "performance-marketing", "web-development"],
    icon: "up",
    extra: {
      local: true,
      process: MKT_STEPS,
      cases: ["cadstar-design", "beehive-trading", "sohar-services"],
      links: [
        { label: "Web development company in Kochi", href: "/kochi/web-development-company/" },
        { label: "Digital marketing agency in Kochi", href: "/services/digital-marketing/" },
      ],
      sections: [
        { h: "Our SEO process", list: [
          ["Month 1: foundations", "Audit, technical fixes, Search Console and Analytics, Google Business Profile and keyword map."],
          ["Months 2 to 3: pages", "New and improved service, location and FAQ pages aimed at the searches that matter."],
          ["Months 3 to 6: authority", "Directory listings, reviews, partner links and articles that build trust with Google."],
          ["Every month", "Rank tracking, reporting and adjustments based on what brings enquiries."],
        ] },
        { h: "Local SEO for Kochi businesses", p: [
          "For most local businesses, the three map results at the top of Google bring more calls than everything else on the page. Getting there depends on a complete Google Business Profile in the right categories, a steady flow of genuine reviews, consistent name, address and phone details across directories, and a website with a clear page for each service and area you cover.",
          "We set all of that up and keep it moving every month, from Kakkanad, Edappally and Vyttila to Thrissur, Kottayam and beyond.",
        ] },
        { h: "SEO for AI search", p: [
          "More customers now ask ChatGPT, Gemini or Google's AI answers for recommendations. These tools lean on the same signals as Google: clear pages that answer questions directly, consistent business listings, reviews and mentions on trusted sites. We structure your content and listings so AI tools can understand and recommend your business, and check monthly whether they do.",
        ] },
      ],
    },
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short: "Google Ads and Meta ads management in Kochi: search, Performance Max, Facebook and Instagram campaigns measured by leads, cost per lead and sales.",
    metaTitle: "Google Ads & Meta Ads Agency in Kochi",
    metaDescription: "Performance marketing agency at Infopark, Kochi. Google Ads, Performance Max, Facebook and Instagram ads with landing pages and conversion tracking, optimised for leads and sales.",
    h1: "Google Ads and Meta ads that pay for themselves.",
    intro: [
      "Norvexa runs Google Ads and Meta ads for businesses in Kochi, across Kerala and in the Gulf. Our performance marketing team plans, builds and manages campaigns that are judged on one thing: how many enquiries or sales you get for the money you spend.",
      "We set up conversion tracking properly before spending a rupee, build landing pages that match each ad, and change campaigns every week based on cost per lead, not clicks or reach.",
    ],
    includes: [
      ["Google Search ads", "Reach people searching for your service right now, with tight keyword control."],
      ["Performance Max and YouTube", "Broader Google campaigns for e-commerce and lead generation."],
      ["Facebook and Instagram ads", "Lead forms, WhatsApp click-to-chat and retargeting campaigns."],
      ["Landing pages", "Fast, focused pages built by our web team for each campaign."],
      ["Conversion tracking", "GA4, Google Tag Manager, Meta Pixel and offline lead tracking set up correctly."],
      ["Creative", "Ad copy, static designs and short videos, tested continually."],
    ],
    benefits: [
      ["Spend with confidence", "Every rupee tracked to a call, form, chat or sale."],
      ["Less wasted budget", "Negative keywords, audience exclusions and weekly search-term reviews."],
      ["Faster learning", "Structured A/B tests on ads, audiences and landing pages."],
      ["Your accounts, your data", "Ad accounts stay in your business's name."],
    ],
    tech: ["Google Ads", "Performance Max", "YouTube Ads", "Meta Ads Manager", "Google Tag Manager", "GA4", "Meta Pixel & Conversions API", "WhatsApp Business"],
    faqs: [
      ["How much should I spend on Google Ads in Kochi?", "It depends on how much each click costs in your industry and how many leads you need. In the free audit we estimate the budget needed to get meaningful results and start with a level you are comfortable testing."],
      ["What does your management fee cover?", "Campaign setup, conversion tracking, creatives, weekly optimisation and a monthly report. We quote a fixed fee after the audit. Ad spend is paid directly to Google or Meta."],
      ["How quickly will ads bring leads?", "Search ads can bring enquiries within days of launch. Campaigns usually settle and improve over the first four to eight weeks."],
      ["Google Ads or Facebook ads?", "Google Ads captures existing demand from people searching. Facebook and Instagram ads create demand and work well for visual products, events, education and real estate. We often test both and move budget to what works."],
      ["Can ads send leads to WhatsApp?", "Yes. Click-to-WhatsApp ads work well in Kerala, and we track those chats as conversions."],
      ["Do you run ads for the UAE and other countries?", "Yes. We manage campaigns for India, the UAE, the wider Gulf and the UK."],
    ],
    related: ["digital-marketing", "seo", "web-development"],
    icon: "bolt",
    extra: {
      local: true,
      process: MKT_STEPS,
      cases: ["eduwings-kuwait", "assist-plus-care", "pt-agri-fresh-indonesia"],
      links: [
        { label: "Digital marketing agency in Kochi", href: "/services/digital-marketing/" },
        { label: "WhatsApp chatbot development", href: "/ai-solutions/whatsapp-chatbot/" },
      ],
      sections: [
        { h: "How we make ads profitable", list: [
          ["Tracking first", "Calls, forms, WhatsApp chats and purchases tracked before launch, so the ad platforms optimise for real results."],
          ["Tight targeting", "Keywords and audiences chosen for buyers, with irrelevant searches excluded every week."],
          ["Matching landing pages", "Each campaign sends people to a page that answers exactly what the ad promised."],
          ["Fast follow-up", "An AI WhatsApp assistant can reply to new leads in seconds, before they call a competitor."],
          ["Weekly optimisation", "Budgets move to the ads, keywords and audiences with the lowest cost per lead."],
        ] },
        { h: "Who performance marketing suits", p: [
          "Ads work best when you know what a customer is worth to you and can handle more enquiries. That makes them a good fit for clinics, training institutes, real estate, interiors, travel, recruitment, e-commerce and B2B services. If your sales team needs more qualified leads every month, ads are usually the fastest lever.",
          "If budgets are tight, we may suggest starting with SEO and your Google Business Profile instead, and adding ads once the basics are in place.",
        ] },
        { h: "Reporting you can understand", p: [
          "Each month you get a short report in plain language: what you spent, how many leads and sales came in, the cost per lead, what we learned and what we will change next. You can also see live numbers any time in a shared dashboard.",
        ] },
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* WHATSAPP CHATBOT  (/ai-solutions/whatsapp-chatbot/)                   */
/* ------------------------------------------------------------------ */
export const WHATSAPP_CHATBOT: Offering = {
  slug: "whatsapp-chatbot",
  title: "WhatsApp Chatbot",
  short: "An AI WhatsApp assistant for your business that answers customers, takes bookings and orders, qualifies leads and hands over to your team, 24/7.",
  metaTitle: "WhatsApp Chatbot Development for Business",
  metaDescription: "WhatsApp chatbot and AI assistant development on the official WhatsApp Business API. Answer customers, take bookings and orders, qualify leads and connect to your CRM.",
  h1: "An AI WhatsApp assistant that answers your customers 24/7.",
  intro: [
    "Your customers already message you on WhatsApp. A Norvexa WhatsApp chatbot answers those messages instantly, day and night, using your own prices, policies and stock. It takes bookings and orders, collects details from new leads and passes the conversation to a person whenever it should.",
    "We build on the official WhatsApp Business Platform from Meta, connect the assistant to your CRM, booking system or ERP, and train it on your business. It understands questions in English, Malayalam, Arabic, Hindi and other languages, including the mixed way people actually type.",
  ],
  includes: [
    ["AI answers from your data", "Prices, services, timings and policies answered accurately, with sources you control."],
    ["Bookings and orders", "Appointments, table bookings, test drives or orders taken inside the chat."],
    ["Lead qualification", "Asks the right questions, scores the lead and alerts your sales team."],
    ["Human handover", "Passes the chat to a person, with the full conversation, whenever needed."],
    ["CRM and system integration", "Zoho, HubSpot, Salesforce, Google Sheets, your ERP or booking software."],
    ["Broadcasts and follow-ups", "Approved message templates for reminders, offers and payment links."],
  ],
  benefits: [
    ["Never miss a lead", "Replies in seconds, including nights, Sundays and holidays."],
    ["Lower workload", "Routine questions answered automatically, so staff handle the important ones."],
    ["More bookings", "Customers can book or order without waiting for a call back."],
    ["Official and secure", "Built on Meta's WhatsApp Business Platform with your verified business name."],
  ],
  tech: ["WhatsApp Business Platform (Cloud API)", "OpenAI", "Claude", "Gemini", "Node.js", "Python", "PostgreSQL", "Zoho", "HubSpot", "Razorpay"],
  faqs: [
    ["How much does a WhatsApp chatbot cost?", "A custom AI WhatsApp assistant typically starts around ₹4.4 to 13 lakh to build, depending on integrations and features. Meta charges its own per-message fees for business-initiated messages, which are billed separately, and AI usage is billed at cost."],
    ["Do I need the WhatsApp Business API?", "Yes. Automated chatbots run on the official WhatsApp Business Platform, not the regular WhatsApp Business app. We handle the setup and verification with you."],
    ["Can I keep my existing WhatsApp number?", "Usually yes. The number moves to the Business Platform, so it can no longer be used in the phone app at the same time. We can also set up a new number if you prefer."],
    ["Will the bot give wrong answers?", "It answers only from information you approve, and hands the chat to a person when it is not sure. We test it with your team before launch and review conversations afterwards."],
    ["Can it understand Malayalam and Manglish?", "Yes. Modern AI models handle Malayalam, Manglish, Arabic and Hindi well, and we test common phrasings from your real customers."],
    ["Can staff take over the conversation?", "Yes. Your team can see every chat in a shared inbox and step in at any time."],
    ["How long does it take to launch?", "A focused assistant usually launches in 6 to 10 weeks, including Meta approval, integration and testing."],
  ],
  related: ["ai-agents", "company-assistant", "ai-apps"],
  icon: "chat",
  extra: {
    process: [
      ["Map conversations", "Review real customer chats to find the top questions and actions."],
      ["Set up WhatsApp", "Business verification, number setup and message templates with Meta."],
      ["Build and connect", "AI assistant, knowledge base and integrations with your systems."],
      ["Test with your team", "Hundreds of test conversations, including tricky ones, before launch."],
      ["Launch and improve", "Go live, review conversations weekly and keep improving answers."],
    ],
    cases: ["beehive-trading", "media-people"],
    links: [
      { label: "AI development company in Kochi", href: "/kochi/ai-development-company/" },
      { label: "Performance marketing (click-to-WhatsApp ads)", href: "/services/performance-marketing/" },
    ],
    sections: [
      { h: "What a WhatsApp AI assistant can do for your business", list: [
        ["Clinics and hospitals", "Book, reschedule and remind patients about appointments, and answer questions on doctors, timings and fees."],
        ["Retail and e-commerce", "Share products and prices, check stock, take orders and send payment links and delivery updates."],
        ["Education and training", "Answer course questions, collect enquiries, book counselling sessions and send fee reminders."],
        ["Real estate", "Share project details, brochures and prices, qualify buyers and book site visits."],
        ["Travel and hospitality", "Answer package questions, take bookings and send itineraries and reminders."],
        ["B2B and services", "Qualify enquiries, share catalogues, prepare quotes and update the CRM."],
      ] },
      { h: "How it works", p: [
        "When a customer messages your number, the assistant reads the message, looks up the answer in the information you have approved, and replies within seconds. If the customer wants to book, order or speak to someone, it collects the details, creates the record in your system and notifies your team. Every conversation is saved, so your staff can see the history and step in at any point.",
        "Because it uses modern AI rather than fixed menus, customers can type naturally, in their own language, and still get a useful answer. Where you prefer buttons and menus, for example to choose a branch or a time slot, we mix both.",
      ] },
      { h: "Chatbot with menus or an AI assistant?", p: [
        "A menu-based bot is cheaper and predictable, and works well for simple tasks such as order tracking. An AI assistant handles open questions, understands mixed languages and feels far more natural, which matters when customers ask things in their own words. Many businesses start with an AI assistant for enquiries and keep menus for structured steps like booking. We will recommend the right mix in the first call.",
      ] },
    ],
    pricing: {
      h: "WhatsApp chatbot cost",
      intro: "Typical starting budget and timeline:",
      rows: [
        ["AI WhatsApp assistant (custom)", "₹4.4 – 13 lakh", "6 – 10 weeks"],
        ["Assistant plus CRM, booking or ERP integration", "Quoted on integrations", "8 – 14 weeks"],
        ["Meta WhatsApp message fees", "Billed by Meta per message", "Ongoing"],
      ],
      note: PRICE_NOTE,
    },
  },
};

/** Service and AI pages that should link to their Kochi page. */
export const KOCHI_FOR: Record<string, string> = {
  "web-development": "web-development-company",
  "ecommerce-development": "web-development-company",
  "mobile-app-development": "app-development-company",
  "custom-software-development": "software-development-company",
  "saas-development": "software-development-company",
  "ai-agents": "ai-development-company",
  "ai-machine-learning": "ai-development-company",
  "company-assistant": "ai-development-company",
};
