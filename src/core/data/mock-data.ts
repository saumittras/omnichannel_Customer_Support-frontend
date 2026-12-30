export type MockChannel = "WHATSAPP" | "MESSENGER" | "INSTAGRAM";
export type MockMode = "AI" | "HUMAN" | "ESCALATED";

export interface MockMessage {
  id: string;
  sender: "CUSTOMER" | "AI" | "AGENT" | "NOTE";
  text: string;
  timestamp: string;
  confidence?: string;
  productMatch?: {
    name: string;
    price: string;
    stock: string;
  };
}

export interface MockConversation {
  id: string;
  customerName: string;
  handle: string;
  channel: MockChannel;
  mode: MockMode;
  lastMessage: string;
  updatedAt: string;
  unread: number;
  messages: MockMessage[];
}

export const MOCK_CONVERSATIONS: MockConversation[] = [
  {
    id: "conv-1",
    customerName: "Rafiqul Islam",
    handle: "+880 1711-234567",
    channel: "WHATSAPP",
    mode: "AI",
    lastMessage: "জি, AirMax Pro Sneaker বর্তমানে স্টকে আছে (১২টি)।",
    updatedAt: "2m ago",
    unread: 1,
    messages: [
      {
        id: "m-1",
        sender: "CUSTOMER",
        text: "ভাইয়া, AirMax Pro Sneaker-টার দাম কত আর M-সাইজ স্টকে আছে?",
        timestamp: "2:14 PM",
      },
      {
        id: "m-2",
        sender: "AI",
        text: "জি, AirMax Pro Sneaker বর্তমানে স্টকে আছে (১২টি)। দাম ৳৪,২৫০। অর্ডার কনফার্ম করতে আপনার নাম ও ঠিকানা দিন।",
        timestamp: "2:14 PM",
        confidence: "98% Confidence • RAG + Active Catalog",
        productMatch: {
          name: "AirMax Pro Sneaker",
          price: "৳4,250",
          stock: "In Stock (12)",
        },
      },
    ],
  },
  {
    id: "conv-2",
    customerName: "Sadia Afrin",
    handle: "@sadia.afrin",
    channel: "INSTAGRAM",
    mode: "ESCALATED",
    lastMessage: "My order #4921 arrived with a broken zipper. Need refund.",
    updatedAt: "8m ago",
    unread: 2,
    messages: [
      {
        id: "m-3",
        sender: "CUSTOMER",
        text: "Hi! My order #4921 arrived with a broken zipper. I need an urgent refund!",
        timestamp: "2:05 PM",
      },
      {
        id: "m-4",
        sender: "NOTE",
        text: "Confidence Gate: Refund request detected. AI paused and escalated to Support Agent.",
        timestamp: "2:05 PM",
      },
    ],
  },
  {
    id: "conv-3",
    customerName: "Tanvir Hasan",
    handle: "fb.com/tanvir.h",
    channel: "MESSENGER",
    mode: "HUMAN",
    lastMessage: "Thanks! I have updated your delivery address to Banani.",
    updatedAt: "22m ago",
    unread: 0,
    messages: [
      {
        id: "m-5",
        sender: "CUSTOMER",
        text: "[Sent Photo] Is this Urban Tech Bomber Jacket available in Black?",
        timestamp: "1:48 PM",
      },
      {
        id: "m-6",
        sender: "AI",
        text: "Matched from your photo: Urban Tech Bomber Jacket (Black). Price: $68.00 — In Stock (8 units).",
        timestamp: "1:48 PM",
        confidence: "95% Vision Match",
        productMatch: {
          name: "Urban Tech Bomber Jacket",
          price: "$68.00",
          stock: "In Stock (8)",
        },
      },
      {
        id: "m-7",
        sender: "AGENT",
        text: "Thanks! I have updated your delivery address to Banani.",
        timestamp: "1:52 PM",
      },
    ],
  },
];

export interface MockProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: string;
  stock: number;
  active: boolean;
}

export const MOCK_PRODUCTS: MockProduct[] = [
  { id: "p-1", sku: "SNK-101", name: "AirMax Pro Sneaker", category: "Footwear", price: "৳4,250", stock: 12, active: true },
  { id: "p-2", sku: "JKT-204", name: "Urban Tech Bomber Jacket", category: "Apparel", price: "$68.00", stock: 8, active: true },
  { id: "p-3", sku: "WTC-309", name: "Chrono Smart Watch V2", category: "Electronics", price: "৳5,800", stock: 24, active: true },
  { id: "p-4", sku: "BAG-412", name: "Minimalist Laptop Backpack", category: "Accessories", price: "৳2,450", stock: 0, active: false },
  { id: "p-5", sku: "EAR-515", name: "Studio ANC Earbuds", category: "Electronics", price: "৳3,990", stock: 19, active: true },
  { id: "p-6", sku: "HDY-620", name: "Oversized Heavy Hoodie", category: "Apparel", price: "৳1,850", stock: 31, active: true },
];

export interface MockChannelItem {
  id: string;
  platform: MockChannel;
  accountName: string;
  identifier: string;
  status: "CONNECTED" | "TOKEN_EXPIRING";
  messagesToday: number;
}

export const MOCK_CHANNELS: MockChannelItem[] = [
  { id: "ch-1", platform: "WHATSAPP", accountName: "DhakaKart Official WA", identifier: "+880 1700-000111", status: "CONNECTED", messagesToday: 412 },
  { id: "ch-2", platform: "MESSENGER", accountName: "DhakaKart Facebook Page", identifier: "Page ID: 1092837465", status: "CONNECTED", messagesToday: 289 },
  { id: "ch-3", platform: "INSTAGRAM", accountName: "@dhakakart.bd", identifier: "IG ID: 883920112", status: "TOKEN_EXPIRING", messagesToday: 164 },
];

export interface MockKbItem {
  id: string;
  title: string;
  category: string;
  language: "EN" | "BN" | "EN / BN";
  vectorStatus: "INDEXED" | "SYNCING";
  updatedAt: string;
}

export const MOCK_KB_ITEMS: MockKbItem[] = [
  { id: "kb-1", title: "Inside Dhaka & Nationwide Delivery Policy", category: "Shipping", language: "EN / BN", vectorStatus: "INDEXED", updatedAt: "2026-12-26" },
  { id: "kb-2", title: "7-Day Return & Damaged Item Refund Rules", category: "Refunds", language: "EN / BN", vectorStatus: "INDEXED", updatedAt: "2026-12-25" },
  { id: "kb-3", title: "Cash on Delivery & bKash/Nagad Payment FAQ", category: "Payments", language: "BN", vectorStatus: "INDEXED", updatedAt: "2026-12-22" },
  { id: "kb-4", title: "Size Guide & Exchange Instructions", category: "Catalog", language: "EN", vectorStatus: "SYNCING", updatedAt: "2026-12-28" },
];

export interface MockTeamMember {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "AGENT";
  status: "ACTIVE" | "INVITED";
}

export const MOCK_TEAM: MockTeamMember[] = [
  { id: "u-1", name: "Tariq Mahmud", email: "tariq@dhakakart.com", role: "ADMIN", status: "ACTIVE" },
  { id: "u-2", name: "Nadia Rahman", email: "nadia@dhakakart.com", role: "AGENT", status: "ACTIVE" },
  { id: "u-3", name: "Farhan Ahmed", email: "farhan@dhakakart.com", role: "AGENT", status: "ACTIVE" },
  { id: "u-4", name: "Mehedi Hasan", email: "mehedi@dhakakart.com", role: "AGENT", status: "INVITED" },
];

export interface MockInvoice {
  id: string;
  invoiceNo: string;
  plan: string;
  amount: string;
  gateway: string;
  status: "PAID" | "PENDING";
  date: string;
}

export const MOCK_INVOICES: MockInvoice[] = [
  { id: "inv-1", invoiceNo: "INV-2026-1201", plan: "Pro (Monthly)", amount: "$49.00", gateway: "SSLCommerz / bKash", status: "PAID", date: "2026-12-01" },
  { id: "inv-2", invoiceNo: "INV-2026-1101", plan: "Pro (Monthly)", amount: "$49.00", gateway: "SSLCommerz / Card", status: "PAID", date: "2026-11-01" },
  { id: "inv-3", invoiceNo: "INV-2026-1001", plan: "Starter (Monthly)", amount: "$19.00", gateway: "Stripe Intl", status: "PAID", date: "2026-10-01" },
];

export interface MockTenant {
  id: string;
  name: string;
  plan: "Starter" | "Pro" | "Biz";
  aiUsed: number;
  aiLimit: number;
  status: "ACTIVE" | "PAST_DUE";
}

export const MOCK_TENANTS: MockTenant[] = [
  { id: "t-1", name: "DhakaKart", plan: "Pro", aiUsed: 11240, aiLimit: 15000, status: "ACTIVE" },
  { id: "t-2", name: "StyleLoft BD", plan: "Biz", aiUsed: 42800, aiLimit: 60000, status: "ACTIVE" },
  { id: "t-3", name: "TechHaat", plan: "Starter", aiUsed: 2490, aiLimit: 2500, status: "PAST_DUE" },
];
