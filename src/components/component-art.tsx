import {
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  Copy,
  Folder,
  GitBranch,
  LoaderCircle,
  Mail,
  Plus,
  Search,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { getExample } from '@/lib/core';

const SURFACE = 'rounded-lg border bg-fd-background';
const PRIMARY = 'bg-fd-primary text-fd-primary-foreground';
const SOLID = `rounded-lg px-3 py-1.5 font-medium ${PRIMARY}`;
const OUTLINE = `${SURFACE} px-3 py-1.5 font-medium`;
const DESTRUCTIVE = 'bg-red-600/10 text-red-700 dark:bg-red-400/15 dark:text-red-400';
const LINE = 'h-2 rounded-full bg-fd-foreground/15';
const MUTED = 'text-fd-muted-foreground';

function Radio({ on, label }: { on?: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`size-4 rounded-full ${on ? 'border-5 border-fd-primary' : 'border'}`} />
      {label}
    </div>
  );
}

function Toggle({ on, label }: { on?: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`flex w-8 rounded-full p-0.5 ${on ? 'bg-fd-primary' : 'bg-fd-border'}`}>
        <span className={`size-3.5 rounded-full bg-fd-background ${on ? 'ml-auto' : ''}`} />
      </span>
      {label}
    </div>
  );
}

function Box({ on, label }: { on?: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`size-4 rounded-sm ${on ? `${PRIMARY} p-0.5` : 'border'}`}>
        {on && <Check className="size-3" />}
      </span>
      {label}
    </div>
  );
}

/** Small drawings of the components, in the colors of the theme. */
const DRAWINGS: Record<string, ReactNode> = {
  accordion: (
    <div className="flex w-48 flex-col divide-y font-medium">
      <span className="flex items-center justify-between py-2">
        Shipping
        <ChevronDown className="size-3.5 rotate-180" />
      </span>
      <span className="flex flex-col gap-2 py-3">
        <span className={`${LINE} w-full`} />
        <span className={`${LINE} w-2/3`} />
      </span>
      <span className="flex items-center justify-between py-2">
        Returns
        <ChevronDown className="size-3.5" />
      </span>
    </div>
  ),
  alert: (
    <div className={`${SURFACE} flex w-52 gap-2 p-3`}>
      <CircleAlert className="mt-0.5 size-4 shrink-0" />
      <div className="flex flex-1 flex-col gap-2">
        <span className="font-medium">Payment failed</span>
        <span className={`${LINE} w-full`} />
        <span className={`${LINE} w-2/3`} />
      </div>
    </div>
  ),
  avatar: (
    <div className="flex items-center gap-2 font-medium">
      <span className="grid size-8 place-items-center rounded-full bg-fd-foreground/10">AS</span>
      <span className="grid size-11 place-items-center rounded-full bg-fd-foreground/10 text-sm">
        JL
      </span>
      <span className="grid size-14 place-items-center rounded-full bg-fd-foreground/10 text-base">
        MK
      </span>
    </div>
  ),
  badge: (
    <div className="flex items-center gap-2 font-medium">
      <span className={`${PRIMARY} rounded-full px-2.5 py-0.5`}>Ready</span>
      <span className="rounded-full border bg-fd-background px-2.5 py-0.5">Draft</span>
      <span className={`${DESTRUCTIVE} rounded-full px-2.5 py-0.5`}>Failed</span>
    </div>
  ),
  breadcrumb: (
    <div className="flex items-center gap-1.5">
      <span className={MUTED}>Projects</span>
      <ChevronRight className={`size-3.5 ${MUTED}`} />
      <span className={MUTED}>Website</span>
      <ChevronRight className={`size-3.5 ${MUTED}`} />
      <span className="font-medium">Settings</span>
    </div>
  ),
  button: (
    <div className="flex items-center gap-2">
      <span className={SOLID}>Save</span>
      <span className={OUTLINE}>Cancel</span>
    </div>
  ),
  'button-group': (
    <div className={`${SURFACE} flex divide-x font-medium`}>
      <span className="px-3 py-1.5">Copy</span>
      <span className="px-3 py-1.5">Paste</span>
      <span className="grid place-items-center px-2">
        <ChevronDown className="size-4" />
      </span>
    </div>
  ),
  card: (
    <div className={`${SURFACE} w-44 overflow-hidden`}>
      <div className="flex flex-col gap-2 p-3">
        <span className="font-medium">New project</span>
        <span className={`${LINE} w-full`} />
        <span className={`${LINE} w-1/2`} />
      </div>
      <div className="flex justify-end border-t bg-fd-muted/50 p-2">
        <span className={`${PRIMARY} rounded-md px-2 py-1 font-medium`}>Create</span>
      </div>
    </div>
  ),
  checkbox: (
    <div className="flex flex-col gap-2.5 font-medium">
      <Box on label="Email me updates" />
      <Box label="Share usage data" />
    </div>
  ),
  collapsible: (
    <div className="flex w-44 flex-col gap-2">
      <span className="flex items-center justify-between font-medium">
        Advanced options
        <ChevronDown className="size-3.5 rotate-180" />
      </span>
      <span className={`${SURFACE} px-2.5 py-1.5`}>Region</span>
      <span className={`${SURFACE} px-2.5 py-1.5`}>Timeout</span>
    </div>
  ),
  'copy-button': (
    <div className={`${SURFACE} flex w-48 items-center justify-between py-1 pr-1 pl-2.5 font-mono`}>
      cargo add
      <span className="rounded-md bg-fd-foreground/10 p-1.5">
        <Copy className="size-3.5" />
      </span>
    </div>
  ),
  'description-list': (
    <div className="grid w-44 grid-cols-2 gap-x-4 gap-y-2.5">
      <span className={MUTED}>Order</span>
      <span className="font-medium">1042</span>
      <span className={MUTED}>Status</span>
      <span className="font-medium">Shipped</span>
      <span className={MUTED}>Total</span>
      <span className="font-medium">$48.00</span>
    </div>
  ),
  dialog: (
    <div className="grid size-full place-items-center bg-black/40">
      <div className="flex w-48 flex-col gap-2.5 rounded-xl border bg-fd-background p-3">
        <span className="font-medium">Delete project?</span>
        <span className={`${LINE} w-5/6`} />
        <div className="mt-1 flex justify-end gap-1.5 font-medium">
          <span className="rounded-md border px-2 py-1">Cancel</span>
          <span className={`${DESTRUCTIVE} rounded-md px-2 py-1`}>Delete</span>
        </div>
      </div>
    </div>
  ),
  'empty-state': (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed px-8 py-4">
      <span className="rounded-lg bg-fd-foreground/10 p-2">
        <Folder className="size-4" />
      </span>
      <span className="font-medium">No projects yet</span>
      <span className={`${LINE} w-28`} />
    </div>
  ),
  field: (
    <div className="flex w-44 flex-col gap-1.5">
      <span className="font-medium">Email</span>
      <span className="rounded-lg border border-red-600 bg-fd-background px-2.5 py-1.5 dark:border-red-400">
        ana@
      </span>
      <span className="text-red-700 dark:text-red-400">Finish the address</span>
    </div>
  ),
  'group-box': (
    <div className="flex w-44 flex-col gap-1.5">
      <span className="font-medium">Network</span>
      <div className={`${SURFACE} flex flex-col gap-2.5 p-3`}>
        <Toggle on label="Use a proxy" />
        <span className={`${LINE} w-2/3`} />
      </div>
    </div>
  ),
  icon: (
    <div className="flex items-center gap-5">
      <Search className="size-4" />
      <GitBranch className="size-6" />
      <Mail className="size-8" />
    </div>
  ),
  input: (
    <div className={`${SURFACE} flex w-44 items-center px-2.5 py-1.5`}>
      New project
      <span className="ml-px h-4 w-px bg-fd-foreground" />
    </div>
  ),
  item: (
    <div className={`${SURFACE} flex w-52 items-center gap-3 p-2.5`}>
      <span className="rounded-md bg-fd-foreground/10 p-2">
        <Folder className="size-4" />
      </span>
      <div className="flex flex-1 flex-col gap-1.5">
        <span className="font-medium">Website</span>
        <span className={`${LINE} w-3/4`} />
      </div>
      <span className="rounded-md border px-2 py-1 font-medium">Open</span>
    </div>
  ),
  kbd: (
    <div className="flex items-center gap-1.5 font-medium">
      <kbd className={`${SURFACE} px-2 py-1 font-sans`}>Ctrl</kbd>
      <kbd className={`${SURFACE} px-2 py-1 font-sans`}>Shift</kbd>
      <kbd className={`${SURFACE} px-2 py-1 font-sans`}>P</kbd>
    </div>
  ),
  label: (
    <div className="flex w-44 flex-col gap-1.5">
      <span className="font-medium">Project name</span>
      <span className={`${SURFACE} h-8`} />
    </div>
  ),
  link: <span className="text-sm font-medium underline underline-offset-4">Read the guide</span>,
  pagination: (
    <div className="flex items-center gap-1 font-medium">
      <ChevronRight className="size-4 rotate-180" />
      <span className="px-2.5 py-1.5">1</span>
      <span className={`${SURFACE} px-2.5 py-1.5`}>2</span>
      <span className="px-2.5 py-1.5">3</span>
      <ChevronRight className="size-4" />
    </div>
  ),
  progress: (
    <div className="h-2 w-44 overflow-hidden rounded-full bg-fd-foreground/15">
      <div className="h-full w-3/5 rounded-full bg-fd-primary" />
    </div>
  ),
  'radio-group': (
    <div className="flex flex-col gap-2.5 font-medium">
      <Radio on label="Everyone" />
      <Radio label="Only my team" />
    </div>
  ),
  select: (
    <div className="flex w-40 flex-col gap-1">
      <div className={`${SURFACE} flex items-center justify-between px-2.5 py-1.5`}>
        Editor
        <ChevronDown className="size-4 opacity-60" />
      </div>
      <div className={`${SURFACE} flex flex-col p-1`}>
        <span className="px-1.5 py-1">Viewer</span>
        <span className="flex items-center justify-between rounded-md bg-fd-foreground/10 px-1.5 py-1">
          Editor
          <Check className="size-3" />
        </span>
      </div>
    </div>
  ),
  separator: (
    <div className="flex w-44 flex-col gap-3">
      <span className="font-medium">Account</span>
      <span className="h-px bg-fd-foreground/20" />
      <span className="font-medium">Billing</span>
    </div>
  ),
  skeleton: (
    <div className="flex w-44 items-center gap-3">
      <span className="size-10 rounded-full bg-fd-foreground/10" />
      <div className="flex flex-1 flex-col gap-2">
        <span className="h-3 rounded-md bg-fd-foreground/10" />
        <span className="h-3 w-2/3 rounded-md bg-fd-foreground/10" />
      </div>
    </div>
  ),
  slider: (
    <div className="relative h-1.5 w-44 rounded-full bg-fd-foreground/15">
      <div className="h-full w-2/3 rounded-full bg-fd-primary" />
      <span className="absolute top-1/2 left-2/3 size-4 -translate-1/2 rounded-full border-2 border-fd-primary bg-fd-background" />
    </div>
  ),
  spinner: <LoaderCircle className="size-7" />,
  switch: (
    <div className="flex flex-col gap-2.5 font-medium">
      <Toggle on label="Security alerts" />
      <Toggle label="Weekly summary" />
    </div>
  ),
  table: (
    <div className="flex w-48 flex-col divide-y">
      <span className={`flex justify-between py-1.5 ${MUTED}`}>
        <span>Client</span>
        <span>Amount</span>
      </span>
      <span className="flex justify-between py-1.5">
        <span className="font-medium">Acme</span>
        <span>$250.00</span>
      </span>
      <span className="flex justify-between py-1.5">
        <span className="font-medium">Globex</span>
        <span>$120.00</span>
      </span>
    </div>
  ),
  tabs: (
    <div className="flex w-44 flex-col gap-3">
      <div className="flex self-start rounded-lg bg-fd-foreground/10 p-0.5 font-medium">
        <span className="rounded-md bg-fd-background px-2.5 py-1">Account</span>
        <span className={`px-2.5 py-1 ${MUTED}`}>Billing</span>
      </div>
      <span className={`${LINE} w-full`} />
      <span className={`${LINE} w-2/3`} />
    </div>
  ),
  toggle: (
    <div className="flex items-center gap-2 text-sm">
      <span className="grid size-9 place-items-center rounded-lg bg-fd-foreground/10 font-bold">
        B
      </span>
      <span className="grid size-9 place-items-center rounded-lg border bg-fd-background italic">
        I
      </span>
    </div>
  ),
  'toggle-group': (
    <div className={`${SURFACE} flex p-0.5 font-medium`}>
      <span className={`px-2.5 py-1 ${MUTED}`}>Day</span>
      <span className="rounded-md bg-fd-foreground/10 px-2.5 py-1">Week</span>
      <span className={`px-2.5 py-1 ${MUTED}`}>Month</span>
    </div>
  ),
  tooltip: (
    <div className="flex flex-col items-center gap-2">
      <span className={`${PRIMARY} rounded-md px-2.5 py-1`}>New branch</span>
      <span className={`${SURFACE} p-2`}>
        <Plus className="size-4" />
      </span>
    </div>
  ),
};

/** The first lines of the first example, for a component that has no drawing yet. */
function CodeArt({ example }: { example: string }) {
  return (
    <pre className="max-h-24 max-w-full overflow-hidden px-6 font-mono text-[0.6875rem] leading-5 text-fd-muted-foreground">
      {getExample(example).snippet.split('\n').slice(0, 4).join('\n')}
    </pre>
  );
}

interface ComponentArtProps {
  slug: string;
  title: string;
  example?: string;
}

/** Decoration for a card. The name and the description beside it carry the meaning. */
export function ComponentArt({ slug, title, example }: ComponentArtProps) {
  const fallback = example ? <CodeArt example={example} /> : <span>{title}</span>;
  return (
    <div
      aria-hidden
      className="grid size-full place-items-center overflow-hidden text-xs text-fd-foreground select-none"
    >
      {DRAWINGS[slug] ?? fallback}
    </div>
  );
}
