import type { ComponentType } from "react";
import Architecture from "./Architecture";
import EcoGrade from "./EcoGrade";
import EventBooking from "./EventBooking";
import Inventory from "./Inventory";
import LeaveManagement from "./LeaveManagement";
import Lifestream from "./Lifestream";
import Splittr from "./Splittr";
import Underwater from "./Underwater";

interface ProjectDrawing {
  Drawing: ComponentType;
  /** Which side of the text the drawing takes on wide screens. Full-width
   *  projects use left or right, half-width ones use top or bottom. */
  side: "left" | "right" | "top" | "bottom";
  /** Space around the drawing. Without it the drawing fills its half. */
  frame?: string;
  /** Column widths for a full-width project, if not the usual ones. */
  columns?: string;
  /** Temporary: turns on ScenePlayer while the drawings are animated in turn. */
  isAnimated?: boolean;
}

/** Drawings by project `id`. A project that isn't listed still works: it shows
 *  its image, or just its text on the block colour. */
export const DRAWINGS: Partial<Record<string, ProjectDrawing>> = {
  ecograde: { Drawing: EcoGrade, side: "right", isAnimated: true },
  splittr: { Drawing: Splittr, side: "top" },
  lifestream: {
    Drawing: Lifestream,
    side: "bottom",
    frame: "pl-gutter wide:pl-12",
  },
  "inventory-system": {
    Drawing: Inventory,
    side: "left",
    frame: "pl-gutter wide:pt-16",
  },
  "leave-management-system": {
    Drawing: LeaveManagement,
    side: "bottom",
    frame: "px-gutter wide:pr-12",
  },
  "architectural-website": { Drawing: Architecture, side: "top" },
  "event-booking": {
    Drawing: EventBooking,
    side: "right",
    frame: "px-gutter pb-16 wide:py-22 wide:pl-0",
    columns: "wide:grid-cols-[1fr_64.17%]",
  },
  "underwater-xplorers": { Drawing: Underwater, side: "bottom" },
};
