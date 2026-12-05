"use client";

import type { ComponentType } from "react";
import type { Shot, ScreenId } from "@/lib/screens";
import { cn } from "@/lib/utils";
import { BrowserFrame, PhoneFrame } from "./frames";
import { EdcAudit, EdcDashboard, EdcForm } from "./screens-edc";
import { TagV1Admin, TagV1Owner, TagV1Scan, TagV2Alert, TagV2Chat, TagV2Web } from "./screens-tag";
import { CareAdmin, CareBooking, CareHome } from "./screens-care";
import { ApparelOverview, BiSecureTag, ChaptersOverview, PipelineRuns } from "./screens-data";
import { AiVector, AiVoice, ThreatApi, ThreatConsole } from "./screens-misc";

export const registry: Record<ScreenId, ComponentType> = {
  "edc-dashboard": EdcDashboard,
  "edc-form": EdcForm,
  "edc-audit": EdcAudit,
  "tag1-admin": TagV1Admin,
  "tag1-scan": TagV1Scan,
  "tag1-owner": TagV1Owner,
  "tag2-alert": TagV2Alert,
  "tag2-chat": TagV2Chat,
  "tag2-web": TagV2Web,
  "cy-home": CareHome,
  "cy-booking": CareBooking,
  "cy-admin": CareAdmin,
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
  const Comp = registry[shot.id];
  const body = (
    <div aria-hidden className="pointer-events-none h-full w-full select-none">
      <Comp />
    </div>
  );
  return (
    <div role={overlay ? "group" : "img"} aria-label={`${shot.title} screen`} className={cn("min-w-0 [contain:inline-size]", className)}>
      {shot.device === "phone" ? (
        <PhoneFrame overlay={overlay}>{body}</PhoneFrame>
      ) : (
        <BrowserFrame url={shot.url ?? "app.example"} overlay={overlay}>{body}</BrowserFrame>
      )}
    </div>
  );
}
