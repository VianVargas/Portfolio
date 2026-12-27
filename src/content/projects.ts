import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    id: "ecograde",
    title: "EcoGrade",
    summary:
      "Analyzes waste one item at a time, checks how contaminated it is, and sorts it for recycling.",
    detail: "Undergraduate thesis. YOLOv11, Python, OpenCV and Raspberry Pi 5",
    layout: "full",
    tone: "ink",
  },
  {
    id: "splittr",
    title: "Splittr",
    summary:
      "Upload a receipt, split the cost and settle in XLM on the Stellar Testnet.",
    detail: "Stellar and Soroban",
    layout: "left",
    tone: "navy",
  },
  {
    id: "lifestream",
    title: "Lifestream",
    summary:
      "Connects blood donors and recipients, with priority-based matching.",
    detail: "PHP and MySQL",
    layout: "right",
    tone: "mist",
  },
  {
    id: "inventory-system",
    title: "Inventory System",
    summary:
      "Each receipt entered updates stock, sales and profit. Works offline.",
    detail: "Client project. React and TypeScript",
    layout: "full",
    tone: "sky",
  },
  {
    id: "leave-management-system",
    title: "Leave Management System",
    summary:
      "Works out monthly leave credits and keeps every employee's leave card.",
    detail: "Client project. Laravel and Livewire",
    layout: "left",
    tone: "ink",
  },
  {
    id: "architectural-website",
    title: "Architectural Website",
    summary: "A portfolio site for an architecture and construction studio.",
    detail: "Client project. React and Tailwind CSS",
    layout: "right",
    tone: "navy",
  },
  {
    id: "event-booking",
    title: "Event Booking",
    summary:
      "One shared schedule for an events team, with totals and balances worked out for them.",
    detail: "Client project. React, TypeScript and Supabase",
    layout: "full",
    tone: "paper",
  },
  {
    id: "underwater-xplorers",
    title: "UnderwaterXplorers",
    summary:
      "Steer a submarine through an animated ocean that changes from day to night.",
    detail: "OpenGL and C++",
    layout: "scene",
    tone: "navy",
  },
];
