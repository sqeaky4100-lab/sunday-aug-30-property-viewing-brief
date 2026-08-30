"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight,
  CircleAlert, ClipboardCheck, Clock3, ExternalLink, House,
  Info, Menu, MessageCircleQuestion, Moon, Navigation, Phone,
  Route, Sun, TimerReset, X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { agent, checklistGroups, quickQuestions, tourStops, type TourStop } from "@/lib/tour-data";

type PropertySection = "overview" | "questions" | "checklist";
type Screen = { kind: "main" } | { kind: "property"; index: number; section: PropertySection };

const cn = (...values: Array<string | false | undefined>) => values.filter(Boolean).join(" ");

function ActionLink({ href, children, variant = "outline", className }: {
  href: string; children: React.ReactNode; variant?: "outline" | "default" | "secondary" | "ghost"; className?: string;
}) {
  return <Button asChild variant={variant} className={cn("h-11 rounded-xl", className)}><a href={href} target="_blank" rel="noreferrer">{children}</a></Button>;
}

function PhotoRail({ stop, priority }: { stop: TourStop; priority?: boolean }) {
  return (
    <div className="photo-rail scrollbar-none" aria-label={`${stop.address} photo gallery`}>
      {stop.photos.map((photo, index) => (
        <figure className="photo-slide" key={photo}>
          <img
            src={photo}
            alt={stop.photoAlts[index] ?? `${stop.address} listing photo ${index + 1}`}
            loading={priority && index === 0 ? "eager" : "lazy"}
            fetchPriority={priority && index === 0 ? "high" : "auto"}
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <figcaption className="photo-count">{index + 1}/{stop.photos.length}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function CardPhotoRail({ stop, priority }: { stop: TourStop; priority?: boolean }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const goTo = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const next = Math.max(0, Math.min(stop.photos.length - 1, index));
    rail.scrollTo({ left: rail.clientWidth * next, behavior: "smooth" });
    setActive(next);
  };
  return (
    <div className="relative h-[15.5rem] overflow-hidden bg-muted">
      <div
        ref={railRef}
        className="card-photo-rail scrollbar-none"
        aria-label={`${stop.address} card photo gallery`}
        onScroll={(event) => {
          const rail = event.currentTarget;
          if (rail.clientWidth) setActive(Math.round(rail.scrollLeft / rail.clientWidth));
        }}
      >
        {stop.photos.map((photo, index) => (
          <figure className="photo-slide" key={photo}>
            <img
              src={photo}
              alt={stop.photoAlts[index] ?? `${stop.address} listing photo ${index + 1}`}
              loading={priority && index === 0 ? "eager" : "lazy"}
              fetchPriority={priority && index === 0 ? "high" : "auto"}
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/60 to-transparent p-3 pb-12 text-white">
        <Badge className="rounded-full border-white/25 bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">#{stop.number}</Badge>
        <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-zinc-900 shadow-sm">{stop.timing}</span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 pt-16 text-white">
        <p className="text-lg font-black tracking-tight">{stop.address}</p><p className="mt-0.5 text-xs text-white/75">{stop.city}</p>
      </div>
      <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} className="gallery-arrow left-2 disabled:opacity-0" aria-label={`Previous photo of ${stop.address}`}><ArrowLeft className="h-4 w-4" /></button>
      <button type="button" onClick={() => goTo(active + 1)} disabled={active === stop.photos.length - 1} className="gallery-arrow right-2 disabled:opacity-0" aria-label={`Next photo of ${stop.address}`}><ArrowRight className="h-4 w-4" /></button>
      <span className="photo-count">{active + 1}/{stop.photos.length}</span>
    </div>
  );
}

function CompactTimeline({ onOpenProperty }: { onOpenProperty: (index: number) => void }) {
  return (
    <details className="timeline-card group mb-4 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_8px_24px_-20px_rgba(15,23,42,.45)]">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-3.5 py-2.5 marker:content-none">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-blue-500/25 bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400"><Clock3 className="h-5 w-5" strokeWidth={1.8} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-[.14em] text-muted-foreground">Today’s route</span>
          <span className="mt-0.5 block truncate text-sm font-semibold">2:15 meet Gwen · leave Donner by 3:00</span>
        </span>
        <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-border px-3.5 pb-3 pt-2">
        <div className="mb-2 flex items-center justify-between rounded-xl bg-muted/70 px-3 py-2">
          <span><span className="block text-[10px] font-semibold uppercase tracking-[.12em] text-muted-foreground">Leave home</span><span className="text-base font-semibold">1:40 PM</span></span>
          <ActionLink href={tourStops[0].appleMaps} variant="outline" className="h-9 border-blue-500/25 bg-card px-3 text-xs font-semibold text-blue-600 hover:bg-blue-50 dark:text-blue-400">Start route <Navigation className="h-3.5 w-3.5" /></ActionLink>
        </div>
        {tourStops.map((stop, index) => (
          <button key={stop.id} type="button" onClick={() => onOpenProperty(index)} className="flex min-h-14 w-full items-center gap-3 border-t border-border py-2 text-left first:border-0">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-muted text-xs font-bold">#{stop.number}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold">{stop.timing}</span>
              <span className="block truncate text-xs text-muted-foreground">{stop.address}</span>
              {index === 0 && <span className="mt-0.5 block text-[10px] font-semibold text-amber-700 dark:text-amber-400">Hard exit at 3:00 PM</span>}
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        ))}
      </div>
    </details>
  );
}

function MainPropertyCard({ stop, priority, onOpen }: { stop: TourStop; priority?: boolean; onOpen: () => void }) {
  const driveTime = stop.drive.match(/~?\d+\s*min/i)?.[0]?.replace(/\s+/g, "") ?? "Route";
  return (
    <Card className="property-search-card overflow-hidden rounded-[1.35rem] border-border bg-card p-0 shadow-[0_14px_34px_-28px_rgba(15,23,42,.7)]">
      <CardPhotoRail stop={stop} priority={priority} />
      <button type="button" onClick={onOpen} className="block w-full text-left" aria-label={`Open full brief for ${stop.address}`}>
        <div className="px-4 pb-3.5 pt-3">
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-lg font-bold tabular-nums">{stop.price}</p><p className="mt-0.5 text-xs text-muted-foreground">{stop.facts[0].value} · {stop.facts[2].value} HOA</p></div>
            <span className="flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">Full brief <ChevronRight className="h-4 w-4" /></span>
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto scrollbar-none">{stop.fit.map((item, index) => <Badge key={item} variant="secondary" className={cn("shrink-0 rounded-lg border px-2 py-1 text-[10px] font-medium", index % 3 === 0 && "border-blue-500/15 bg-blue-500/[.07] text-blue-700 dark:text-blue-300", index % 3 === 1 && "border-emerald-500/15 bg-emerald-500/[.07] text-emerald-700 dark:text-emerald-300", index % 3 === 2 && "border-violet-500/15 bg-violet-500/[.07] text-violet-700 dark:text-violet-300")}>{item}</Badge>)}</div>
        </div>
      </button>
      <div className="property-links grid grid-cols-2 border-t border-border bg-zinc-50/90 dark:bg-zinc-900/65">
        <a href={stop.appleMaps} target="_blank" rel="noreferrer" className="quick-action flex-col gap-0 border-r border-border text-blue-600 dark:text-blue-400"><span className="flex items-center gap-1.5"><Navigation className="h-4 w-4" strokeWidth={1.8} /> Apple Maps</span><span className="text-[10px] font-medium text-muted-foreground">{driveTime}</span></a>
        <a href={stop.listingUrl} target="_blank" rel="noreferrer" className="quick-action text-blue-600 dark:text-blue-400"><ExternalLink className="h-4 w-4" strokeWidth={1.8} /> Listing</a>
      </div>
    </Card>
  );
}

function MainPage({ onOpenProperty }: { onOpenProperty: (index: number) => void }) {
  const [single, setSingle] = useState(false);
  const [singleIndex, setSingleIndex] = useState(0);
  return (
    <>
      <CompactTimeline onOpenProperty={onOpenProperty} />
      <div className="mb-3 flex items-end justify-between gap-3">
        <div><p className="section-kicker">Three active listings</p><h1 className="mt-1 text-xl font-black tracking-tight">Today’s property cards</h1></div>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-2.5 py-1.5"><span className={cn("text-[11px] font-bold", !single ? "text-foreground" : "text-muted-foreground")}>Scroll</span><Switch checked={single} onCheckedChange={setSingle} aria-label="Toggle single property preview" /><span className={cn("text-[11px] font-bold", single ? "text-foreground" : "text-muted-foreground")}>Single</span></div>
      </div>
      {single ? (
        <div><MainPropertyCard stop={tourStops[singleIndex]} priority onOpen={() => onOpenProperty(singleIndex)} /><div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2"><Button variant="outline" className="h-11 rounded-xl" disabled={singleIndex === 0} onClick={() => setSingleIndex((value) => Math.max(0, value - 1))}><ArrowLeft className="h-4 w-4" /> Previous</Button><span className="px-2 text-xs font-bold tabular-nums text-muted-foreground">{singleIndex + 1}/3</span><Button variant="outline" className="h-11 rounded-xl" disabled={singleIndex === tourStops.length - 1} onClick={() => setSingleIndex((value) => Math.min(tourStops.length - 1, value + 1))}>Next <ArrowRight className="h-4 w-4" /></Button></div></div>
      ) : <div className="space-y-5">{tourStops.map((stop, index) => <MainPropertyCard key={stop.id} stop={stop} priority={index === 0} onOpen={() => onOpenProperty(index)} />)}</div>}
      <Card className="mt-4 rounded-2xl border-dashed p-4"><div className="flex items-start gap-3"><X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" /><div><Badge variant="outline" className="rounded-md text-[10px]">OFF ROUTE · PENDING</Badge><p className="mt-2 text-sm font-bold">8625 E Belleview Pl #1076</p><p className="mt-1 text-xs leading-4 text-muted-foreground">Do not spend tour time here unless Gwen confirms it returned active or wants a backup offer.</p></div></div></Card>
    </>
  );
}

function OverviewPanel({ stop }: { stop: TourStop }) {
  return (
    <div className="space-y-3.5">
      <section className="decision-callout"><p className="section-kicker">Decide first</p><p className="mt-1.5 text-sm font-semibold leading-5">{stop.decideFirst}</p></section>
      <div className="grid grid-cols-2 gap-2">
        <section className="rounded-xl border border-emerald-600/20 bg-emerald-500/[.045] p-3"><p className="text-[10px] font-bold uppercase tracking-[.12em] text-emerald-700 dark:text-emerald-300">Pros</p><ul className="mt-2 space-y-1.5">{stop.fit.map((item) => <li key={item} className="flex gap-1.5 text-xs leading-4"><Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />{item}</li>)}</ul></section>
        <section className="rounded-xl border border-rose-600/20 bg-rose-500/[.04] p-3"><p className="text-[10px] font-bold uppercase tracking-[.12em] text-rose-700 dark:text-rose-300">Tradeoffs</p><ul className="mt-2 space-y-1.5">{stop.concerns.map((item) => <li key={item} className="flex gap-1.5 text-xs leading-4"><X className="mt-0.5 h-3 w-3 shrink-0 text-rose-600" />{item}</li>)}</ul></section>
      </div>
      <details open className="info-accordion rounded-2xl border border-border bg-card"><summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-3 text-sm font-semibold">Key details <ChevronDown className="h-4 w-4 text-muted-foreground" /></summary><div className="grid grid-cols-2 gap-2 border-t border-border p-3">{stop.facts.map((fact) => <div key={fact.label} className={cn("rounded-xl border border-border bg-background px-3 py-2.5", fact.tone === "warn" && "border-amber-500/25", fact.tone === "good" && "border-emerald-500/20")}><p className="text-[9px] font-bold uppercase tracking-[.12em] text-muted-foreground">{fact.label}</p><p className="mt-1 text-[12px] font-semibold leading-4">{fact.value}</p></div>)}</div></details>
      <details className="info-accordion rounded-2xl border border-amber-500/25 bg-card"><summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-3 text-sm font-semibold"><span className="flex items-center gap-2"><CircleAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />Due diligence</span><ChevronDown className="h-4 w-4 text-muted-foreground" /></summary><p className="border-t border-border px-3.5 py-3 text-sm leading-5">{stop.watch}</p></details>
      <details className="info-accordion rounded-2xl border border-border bg-card"><summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-3 text-sm font-semibold">Everyday fit <ChevronDown className="h-4 w-4 text-muted-foreground" /></summary><div className="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border px-3.5 py-3 text-sm"><span className="text-muted-foreground">Commute</span><span className="text-right font-semibold">{stop.commute}</span><span className="text-muted-foreground">Tour timing</span><span className="text-right font-semibold">{stop.timing}</span><span className="text-muted-foreground">Laundry</span><span className="text-right font-semibold">{stop.facts.find((fact) => fact.label === "Laundry")?.value}</span><span className="text-muted-foreground">Parking</span><span className="text-right font-semibold">{stop.facts.find((fact) => fact.label === "Parking")?.value}</span></div></details>
      <div className="grid grid-cols-2 gap-2"><ActionLink href={stop.appleMaps} variant="outline" className="border-blue-500/25 text-blue-600 dark:text-blue-400"><Navigation className="h-4 w-4" /> Apple Maps</ActionLink><ActionLink href={stop.listingUrl} className="border-blue-500/25 text-blue-600 dark:text-blue-400"><ExternalLink className="h-4 w-4" /> Live listing</ActionLink></div>
    </div>
  );
}

function QuestionsPanel({ stop }: { stop: TourStop }) {
  return (
    <div>
      <Card className="mb-3 rounded-2xl border-border bg-muted/45 p-3"><p className="text-xs font-medium leading-4 text-muted-foreground">Ask in order. Tap a question for context.</p></Card>
      <div className="space-y-2">{stop.questions.map((item, index) => <details key={item.question} className="question-row group"><summary className="flex cursor-pointer list-none gap-2.5"><span className="question-number">{index + 1}</span><span className="flex-1 text-sm font-semibold leading-5">{item.question}</span><ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" /></summary><p className="ml-[2.25rem] mt-2 border-t border-border pt-2 text-xs leading-4 text-muted-foreground">{item.why}</p></details>)}</div>
      <details className="mt-4 rounded-2xl border border-border bg-card p-3.5"><summary className="cursor-pointer text-sm font-extrabold">Cross-property follow-ups</summary><ol className="mt-3 space-y-2.5">{quickQuestions.slice(0, 4).map((question, index) => <li key={question} className="flex gap-2.5 text-sm leading-5"><span className="text-xs font-black text-muted-foreground">{index + 1}</span>{question}</li>)}</ol></details>
    </div>
  );
}

function PropertyChecklist({ stop }: { stop: TourStop }) {
  const storageKey = `tour-${stop.id}-checklist`;
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    const stored = window.localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : {};
  });
  const toggle = (item: string) => setChecked((current) => { const next = { ...current, [item]: !current[item] }; window.localStorage.setItem(storageKey, JSON.stringify(next)); return next; });
  return <div><Card className="mb-3 rounded-2xl border-blue-500/25 bg-card p-4"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-500/25 bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400"><ClipboardCheck className="h-5 w-5" /></span><div><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-muted-foreground">Before leaving</p><p className="mt-0.5 text-xl font-bold">{Object.values(checked).filter(Boolean).length}/{stop.inspect.length} checked</p></div></div></Card><Card className="overflow-hidden rounded-2xl border-border p-0 shadow-sm">{stop.inspect.map((item, index) => <button key={item} type="button" onClick={() => toggle(item)} className={cn("flex min-h-16 w-full items-center gap-3 bg-card px-3.5 py-3 text-left hover:bg-muted/60 active:bg-muted", index > 0 && "border-t border-border")}><span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-blue-500/45 text-white", checked[item] && "border-blue-600 bg-blue-600")}>{checked[item] && <Check className="h-3.5 w-3.5" />}</span><span className={cn("text-sm font-medium leading-5 text-foreground", checked[item] && "text-muted-foreground line-through")}>{item}</span></button>)}</Card></div>;
}

function PropertyPage({ stop, section, onSection, onBack }: { stop: TourStop; section: PropertySection; onSection: (section: PropertySection) => void; onBack: () => void }) {
  return (
    <div>
      <button type="button" onClick={onBack} className="mb-2 flex min-h-10 items-center gap-1 text-xs font-extrabold text-muted-foreground"><ArrowLeft className="h-4 w-4" /> All properties</button>
      <section className="-mx-3.5 border-y border-border bg-card"><div className="relative"><PhotoRail stop={stop} priority /><div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/60 to-transparent p-3 pb-12 text-white"><span className="rounded-full border border-white/25 bg-black/45 px-2.5 py-1 text-[10px] font-semibold backdrop-blur">#{stop.number}</span><span className="rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold backdrop-blur">Swipe photos</span></div></div><div className="px-4 py-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400"><Clock3 className="h-3.5 w-3.5" strokeWidth={1.8} /> {stop.timing}</p><h1 className="mt-1 text-xl font-bold tracking-tight">{stop.address}</h1><p className="mt-0.5 text-sm text-muted-foreground">{stop.city}</p></div><p className="shrink-0 text-lg font-bold tabular-nums">{stop.price}</p></div><p className="mt-3 rounded-xl border border-border bg-muted/60 px-3 py-2 text-xs font-semibold">{stop.timingNote}</p></div></section>
      <Tabs value={section} onValueChange={(value) => onSection(value as PropertySection)} className="mt-3"><TabsList className="relative grid h-12 w-full grid-cols-3 rounded-[10px] border border-border bg-muted p-1"><span aria-hidden="true" className={cn("absolute bottom-1 left-1 top-1 w-[calc(33.333%_-_0.333rem)] rounded-[7px] border border-border bg-card shadow-sm transition-transform duration-200 ease-out", section === "questions" && "translate-x-full", section === "checklist" && "translate-x-[200%]")} /><TabsTrigger value="overview" className="relative z-10 rounded-[7px] bg-transparent text-[11px] font-semibold shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none"><Info className="h-3.5 w-3.5" /> Info</TabsTrigger><TabsTrigger value="questions" className="relative z-10 rounded-[7px] bg-transparent text-[11px] font-semibold shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none"><MessageCircleQuestion className="h-3.5 w-3.5" /> Questions</TabsTrigger><TabsTrigger value="checklist" className="relative z-10 rounded-[7px] bg-transparent text-[11px] font-semibold shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none"><ClipboardCheck className="h-3.5 w-3.5" /> Checklist</TabsTrigger></TabsList><TabsContent value="overview" className="mt-3"><OverviewPanel stop={stop} /></TabsContent><TabsContent value="questions" className="mt-3"><QuestionsPanel stop={stop} /></TabsContent><TabsContent value="checklist" className="mt-3"><PropertyChecklist stop={stop} /></TabsContent></Tabs>
    </div>
  );
}

function GlobalChecklist() {
  const allItems = useMemo(() => checklistGroups.flatMap((group) => group.items), []);
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    const stored = window.localStorage.getItem("tour-checklist-2026-08-30");
    return stored ? JSON.parse(stored) : {};
  });
  const toggle = (item: string) => setChecked((current) => { const next = { ...current, [item]: !current[item] }; window.localStorage.setItem("tour-checklist-2026-08-30", JSON.stringify(next)); return next; });
  return <div className="space-y-4"><Card className="rounded-2xl bg-zinc-950 p-4 text-white dark:bg-white dark:text-zinc-950"><div className="flex items-end justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.14em] opacity-60">Whole-tour checklist</p><p className="mt-1 text-2xl font-black">{allItems.filter((item) => checked[item]).length}/{allItems.length}</p></div><Button size="sm" variant="secondary" className="rounded-lg" onClick={() => { setChecked({}); window.localStorage.removeItem("tour-checklist-2026-08-30"); }}><TimerReset className="h-4 w-4" /> Reset</Button></div></Card>{checklistGroups.map((group) => <section key={group.title}><h2 className="mb-2 text-sm font-extrabold">{group.title}</h2><Card className="overflow-hidden rounded-2xl p-0">{group.items.map((item, index) => <button key={item} type="button" onClick={() => toggle(item)} className={cn("flex min-h-14 w-full items-center gap-3 px-3.5 py-3 text-left active:bg-muted/70", index > 0 && "border-t border-border")}><span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-border", checked[item] && "border-foreground bg-foreground text-background")}>{checked[item] && <Check className="h-3.5 w-3.5" />}</span><span className={cn("text-sm font-medium leading-5", checked[item] && "text-muted-foreground line-through")}>{item}</span></button>)}</Card></section>)}</div>;
}

function SideMenu({ screen, onNavigate, close }: { screen: Screen; onNavigate: (next: Screen) => void; close: () => void }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(screen.kind === "property" ? { [tourStops[screen.index].id]: true } : {});
  const go = (next: Screen) => { onNavigate(next); close(); };
  return (
    <div className="px-3 pb-8">
      <div className="mb-3 grid grid-cols-2 gap-2"><ActionLink href={`tel:${agent.phone}`} variant="default"><Phone className="h-4 w-4" /> Call Gwen</ActionLink><ActionLink href={`sms:${agent.phone}`}><MessageCircleQuestion className="h-4 w-4" /> Text</ActionLink></div><Separator />
      <section className="my-3 grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/45 p-2.5" aria-label="Tour weather"><div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg border border-orange-500/25 bg-card text-orange-600"><Sun className="h-4 w-4" /></span><span><span className="block text-sm font-semibold">105°F</span><span className="block text-[10px] text-muted-foreground">Storm risk later</span></span></div><div className="flex items-center gap-2 border-l border-border pl-2.5"><span className="grid h-8 w-8 place-items-center rounded-lg border border-amber-500/25 bg-card text-amber-500"><Sun className="h-4 w-4" /></span><span><span className="block text-sm font-semibold">6:56 PM</span><span className="block text-[10px] text-muted-foreground">Sunset</span></span></div></section><Separator />
      <button type="button" onClick={() => go({ kind: "main" })} className={cn("mt-3 flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-extrabold", screen.kind === "main" ? "bg-foreground text-background" : "active:bg-muted")}><House className="h-4 w-4" /> Main page</button>
      <p className="mb-2 mt-5 px-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-muted-foreground">Property views</p>
      <div className="space-y-1">{tourStops.map((stop, index) => { const isOpen = expanded[stop.id]; const isActive = screen.kind === "property" && screen.index === index; return <div key={stop.id} className={cn("rounded-xl", isActive && "bg-muted/70")}><div className="flex min-h-14 items-center gap-1 px-1"><button type="button" onClick={() => go({ kind: "property", index, section: "overview" })} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-2 text-left"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-xs font-black text-background">{stop.number}</span><span className="min-w-0 flex-1"><span className="block text-[11px] font-black">{stop.timing}</span><span className="block truncate text-xs text-muted-foreground">{stop.address}</span></span></button><button type="button" onClick={() => setExpanded((current) => ({ ...current, [stop.id]: !current[stop.id] }))} className="grid h-11 w-11 place-items-center rounded-lg active:bg-muted" aria-label={`Show ${stop.shortName} page links`}><ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} /></button></div>{isOpen && <div className="mb-1 ml-12 border-l border-border pl-2">{([ ["overview", Info, "Main information"], ["questions", MessageCircleQuestion, "Questions"], ["checklist", ClipboardCheck, "Checklist"] ] as const).map(([section, Icon, label]) => <button key={section} type="button" onClick={() => go({ kind: "property", index, section })} className={cn("flex min-h-10 w-full items-center gap-2 rounded-lg px-2 text-left text-xs font-bold", isActive && screen.section === section ? "bg-foreground text-background" : "active:bg-muted")}><Icon className="h-3.5 w-3.5" /> {label}</button>)}</div>}</div>; })}</div>
      <Separator className="my-4" /><p className="px-2 text-[11px] leading-4 text-muted-foreground">Only Donner has a fixed appointment time. Kirkland and Hayden times are route estimates.</p>
    </div>
  );
}

export default function TourApp() {
  const [screen, setScreen] = useState<Screen>({ kind: "main" });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dark, setDark] = useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("dark"));
  const [showGlobalChecklist, setShowGlobalChecklist] = useState(false);
  const navigate = (next: Screen) => { setShowGlobalChecklist(false); setScreen(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const setTheme = (value: boolean) => { setDark(value); document.documentElement.classList.toggle("dark", value); window.localStorage.setItem("tour-theme", value ? "dark" : "light"); };
  const currentStop = screen.kind === "property" ? tourStops[screen.index] : null;
  const title = showGlobalChecklist ? "Tour checklist" : currentStop ? currentStop.shortName : "Sunday tour";
  return (
    <main className="min-h-dvh bg-background text-foreground"><div className="mx-auto min-h-dvh w-full max-w-[600px] border-x border-border/60 bg-background shadow-[0_0_80px_-50px_rgba(0,0,0,.45)]">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 px-3 py-2 backdrop-blur-xl"><div className="flex h-11 items-center justify-between">
        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}><SheetTrigger asChild><Button size="icon" variant="ghost" className="h-10 w-10 rounded-xl" aria-label="Open property navigation"><Menu className="h-5 w-5" /></Button></SheetTrigger><SheetContent side="left" className="w-[88vw] max-w-[360px] overflow-y-auto bg-background p-0"><SheetHeader className="p-5 pb-3 text-left"><SheetTitle className="text-xl font-black">Sunday tour</SheetTitle><SheetDescription>August 30 · Gwen Anastassatos</SheetDescription></SheetHeader><SideMenu screen={screen} onNavigate={navigate} close={() => setDrawerOpen(false)} /></SheetContent></Sheet>
        <div className="text-center"><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-muted-foreground">Sunday · Aug 30</p><p className="text-sm font-black">{title} · 2:15 PM</p></div>
        <Button size="icon" variant="ghost" className="h-10 w-10 rounded-xl" aria-label={dark ? "Use light mode" : "Use dark mode"} onClick={() => setTheme(!dark)}>{dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</Button>
      </div></header>
      <div className="px-3.5 pb-28 pt-3">{showGlobalChecklist ? <GlobalChecklist /> : screen.kind === "main" ? <MainPage onOpenProperty={(index) => navigate({ kind: "property", index, section: "overview" })} /> : <PropertyPage key={tourStops[screen.index].id} stop={tourStops[screen.index]} section={screen.section} onSection={(section) => setScreen({ kind: "property", index: screen.index, section })} onBack={() => navigate({ kind: "main" })} />}</div>
      <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[600px] border-t border-border/80 bg-background/95 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-xl" aria-label="Quick tour navigation"><div className="grid grid-cols-4">
        <button type="button" onClick={() => navigate({ kind: "main" })} className={cn("bottom-action", !showGlobalChecklist && screen.kind === "main" ? "text-foreground" : "text-muted-foreground")}><House className="h-5 w-5" /> Main</button>
        <button type="button" onClick={() => { setShowGlobalChecklist(false); if (screen.kind === "main") document.querySelector(".timeline-card")?.setAttribute("open", ""); else setScreen({ kind: "property", index: screen.index, section: "overview" }); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="bottom-action text-muted-foreground"><Route className="h-5 w-5" /> Route</button>
        <button type="button" onClick={() => { setShowGlobalChecklist(false); if (screen.kind === "property") setScreen({ kind: "property", index: screen.index, section: "questions" }); else navigate({ kind: "property", index: 0, section: "questions" }); }} className={cn("bottom-action", !showGlobalChecklist && screen.kind === "property" && screen.section === "questions" ? "text-foreground" : "text-muted-foreground")}><MessageCircleQuestion className="h-5 w-5" /> Ask</button>
        <button type="button" onClick={() => { setShowGlobalChecklist(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={cn("bottom-action", showGlobalChecklist ? "text-foreground" : "text-muted-foreground")}><ClipboardCheck className="h-5 w-5" /> Check</button>
      </div></nav>
    </div></main>
  );
}
