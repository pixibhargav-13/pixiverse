"use client";

import type { ComponentType } from "react";
import type { Shot, ScreenId } from "@/lib/screens";
import { cn } from "@/lib/utils";
import { BrowserFrame, BrowserImage, PhoneFrame, PhoneImage } from "./frames";
import { EdcAudit, EdcDashboard, EdcForm } from "./screens-edc";
import { CareAdmin, CareBooking, CareHome, CareReview } from "./screens-care";
import { ApparelOverview, BiSecureTag, ChaptersOverview, PipelineRuns } from "./screens-data";
import { AiVector, AiVoice, ThreatApi, ThreatConsole } from "./screens-misc";

export const registry: Partial<Record<ScreenId, ComponentType>> = {
  "edc-dashboard": EdcDashboard,
  "edc-form": EdcForm,
  "edc-audit": EdcAudit,
  "cy-home": CareHome,
  "cy-booking": CareBooking,
  "cy-admin": CareAdmin,
  "cy-review": CareReview,
  "bi-securetag": BiSecureTag,
  "apparel-overview": ApparelOverview,
  "pipeline-runs": PipelineRuns,
  "chapters-overview": ChaptersOverview,
  "ti-console": ThreatConsole,
  "ti-api": ThreatApi,
  "ai-vector": AiVector,
  "ai-voice": AiVoice,
};

/** A product screen inside the right device frame. Purely decorative for assistive tech. */
export function Screen({ shot, className, overlay }: { shot: Shot; className?: string; overlay?: React.ReactNode }) {
  const alt = `${shot.title} screen`;
  if (shot.image) {
    return (
      <div role={overlay ? "group" : undefined} aria-label={overlay ? alt : undefined} className={cn("min-w-0 [contain:inline-size]", className)}>
        {shot.device === "phone" ? (
          <PhoneImage image={shot.image} alt={alt} overlay={overlay} />
        ) : (
          <BrowserImage url={shot.url ?? "securetag.in"} image={shot.image} alt={alt} overlay={overlay} />
        )}
      </div>
    );
  }
  const Comp = registry[shot.id];
  if (!Comp) return null;
  const body = (
    <div aria-hidden className="pointer-events-none h-full w-full select-none">
      <Comp />
    </div>
  );
  return (
    <div role={overlay ? "group" : "img"} aria-label={alt} className={cn("min-w-0 [contain:inline-size]", className)}>
      {shot.device === "phone" ? (
        <PhoneFrame overlay={overlay}>{body}</PhoneFrame>
      ) : (
        <BrowserFrame url={shot.url ?? "app.example"} overlay={overlay}>{body}</BrowserFrame>
      )}
    </div>
  );
}
