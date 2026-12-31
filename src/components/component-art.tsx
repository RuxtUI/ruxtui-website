import {
  ArrowUp,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Copy,
  FileText,
  Folder,
  GitBranch,
  GripVertical,
  Image as ImageIcon,
  LoaderCircle,
  Mail,
  Minus,
  MousePointer2,
  Paperclip,
  Plus,
  Search,
  Star,
  Upload,
  X,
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
const CALENDAR_DAYS: Record<number, string> = {
  10: `rounded-md ${PRIMARY}`,
  11: 'bg-fd-muted',
  12: 'bg-fd-muted',
  13: `rounded-md ${PRIMARY}`,
};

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
  'alert-dialog': (
    <div className={`${SURFACE} flex w-48 flex-col gap-2 p-3`}>
      <span className="font-medium">Discard changes?</span>
      <span className={`${LINE} w-3/4`} />
      <div className="mt-1 flex justify-end gap-1.5">
        <span className={`${SURFACE} px-2 py-1 font-medium`}>Keep</span>
        <span className={`rounded-lg px-2 py-1 font-medium ${DESTRUCTIVE}`}>Discard</span>
      </div>
    </div>
  ),
  attachment: (
    <div className={`${SURFACE} flex items-center gap-2 p-2 pr-3`}>
      <span className="rounded-md bg-fd-muted p-2">
        <FileText className="size-4" />
      </span>
      <span className="flex flex-col">
        <span className="font-medium">report.pdf</span>
        <span className={MUTED}>PDF, 2.4 MB</span>
      </span>
    </div>
  ),
  autocomplete: (
    <div className="flex w-40 flex-col gap-1">
      <span className={`${SURFACE} px-2.5 py-1.5`}>Lon</span>
      <div className={`${SURFACE} flex flex-col p-1 shadow-sm`}>
        <span className="rounded bg-fd-muted px-2 py-0.5">London</span>
        <span className="px-2 py-0.5">Londrina</span>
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
  bubble: (
    <div className="flex w-44 flex-col gap-1.5">
      <span className="mr-auto rounded-2xl bg-fd-muted px-3 py-1.5">Are we still on?</span>
      <span className={`${PRIMARY} ml-auto rounded-2xl px-3 py-1.5`}>Yes!</span>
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
  calendar: (
    <div className="grid grid-cols-7 text-center">
      {Array.from({ length: 21 }, (_, day) => (
        <span key={day} className={`w-7 py-1 ${CALENDAR_DAYS[day + 1] ?? ''}`}>
          {day + 1}
        </span>
      ))}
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
  carousel: (
    <div className="flex items-center gap-2">
      <ChevronRight className="size-4 rotate-180" />
      <div className="flex flex-col items-center gap-2">
        <span className={`${SURFACE} grid h-16 w-28 place-items-center text-sm font-medium`}>
          2
        </span>
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-fd-foreground/20" />
          <span className="size-1.5 rounded-full bg-fd-primary" />
          <span className="size-1.5 rounded-full bg-fd-foreground/20" />
        </span>
      </div>
      <ChevronRight className="size-4" />
    </div>
  ),
  chart: (
    <div className="flex h-20 w-40 items-end gap-2 border-b">
      <span className="h-1/2 flex-1 rounded-t bg-[#257DE0]" />
      <span className="h-4/5 flex-1 rounded-t bg-[#257DE0]" />
      <span className="h-3/5 flex-1 rounded-t bg-[#257DE0]" />
      <span className="h-full flex-1 rounded-t bg-[#257DE0]" />
      <span className="h-2/3 flex-1 rounded-t bg-[#257DE0]" />
    </div>
  ),
  checkbox: (
    <div className="flex flex-col gap-2.5 font-medium">
      <Box on label="Email me updates" />
      <Box label="Share usage data" />
    </div>
  ),
  'chip-group': (
    <div className="flex items-center gap-1.5">
      <span className="flex items-center gap-1 rounded-md bg-fd-muted px-2 py-1 font-medium">
        Open <X className={`size-3 ${MUTED}`} />
      </span>
      <span className="flex items-center gap-1 rounded-md bg-fd-muted px-2 py-1 font-medium">
        Mine <X className={`size-3 ${MUTED}`} />
      </span>
    </div>
  ),
  'code-block': (
    <div className={`${SURFACE} w-52 overflow-hidden`}>
      <span className={`flex items-center justify-between border-b px-3 py-1.5 ${MUTED}`}>
        main.rs <Copy className="size-3.5" />
      </span>
      <div className="flex gap-3 p-3 font-mono">
        <span className={`flex flex-col gap-1 ${MUTED}`}>
          <span>1</span>
          <span>2</span>
        </span>
        <span className="flex flex-col gap-1">
          <span>let a = 2;</span>
          <span>let b = 3;</span>
        </span>
      </div>
    </div>
  ),
  'code-editor': (
    <div className={`${SURFACE} flex w-52 gap-3 p-3 font-mono`}>
      <span className={`flex flex-col gap-1 ${MUTED}`}>
        <span>1</span>
        <span>2</span>
        <span>3</span>
      </span>
      <span className="flex flex-col gap-1">
        <span>fn main() &#123;</span>
        <span className="flex items-center pl-4">
          run()
          <span className="ml-px h-3.5 w-px bg-fd-foreground" />
        </span>
        <span>&#125;</span>
      </span>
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
  'color-picker': (
    <div className={`${SURFACE} flex w-36 flex-col gap-2 p-2`}>
      <span className="h-12 rounded-md bg-linear-to-br from-white via-[#F15322] to-black" />
      <span className="h-2 rounded-full bg-[linear-gradient(to_right,red,yellow,lime,cyan,blue,magenta,red)]" />
      <span className="font-mono">#F15322</span>
    </div>
  ),
  combobox: (
    <div className="flex w-40 flex-col gap-1">
      <span className={`${SURFACE} flex items-center px-2.5 py-1.5`}>
        Rust
        <ChevronDown className={`ml-auto size-3 ${MUTED}`} />
      </span>
      <div className={`${SURFACE} flex flex-col shadow-sm`}>
        <span className={`flex items-center gap-2 border-b px-2.5 py-1 ${MUTED}`}>
          <Search className="size-3" />
          ru
        </span>
        <span className="m-1 flex items-center rounded bg-fd-muted px-2 py-0.5">
          Rust
          <Check className="ml-auto size-3" />
        </span>
      </div>
    </div>
  ),
  command: (
    <div className={`${SURFACE} flex w-44 flex-col shadow-sm`}>
      <span className={`flex items-center gap-2 border-b px-2.5 py-1.5 ${MUTED}`}>
        <Search className="size-3" />
        Type a command
      </span>
      <div className="flex flex-col p-1">
        <span className="flex items-center gap-2 rounded bg-fd-muted px-2 py-0.5">
          <CalendarDays className="size-3" />
          Calendar
        </span>
        <span className="flex items-center gap-2 px-2 py-0.5">
          <Mail className="size-3" />
          Messages
        </span>
      </div>
    </div>
  ),
  'context-menu': (
    <div className="relative h-24 w-44 rounded-lg border border-dashed">
      <div className={`${SURFACE} absolute top-6 left-12 flex w-28 flex-col p-1 shadow-sm`}>
        <span className="rounded bg-fd-muted px-2 py-0.5">Rename</span>
        <span className="px-2 py-0.5">Copy path</span>
      </div>
      <MousePointer2 className="absolute top-3 left-9 size-4 fill-current" />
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
  'data-table': (
    <div className={`${SURFACE} flex w-48 flex-col divide-y overflow-hidden`}>
      <span className={`flex justify-between px-2.5 py-1.5 font-medium ${MUTED}`}>
        <span className="flex items-center gap-1">
          Name <ChevronDown className="size-3" />
        </span>
        <span>Size</span>
      </span>
      <span className="flex justify-between bg-fd-foreground/10 px-2.5 py-1.5">
        <span>main.rs</span>
        <span>4 KB</span>
      </span>
      <span className="flex justify-between px-2.5 py-1.5">
        <span>theme.rs</span>
        <span>9 KB</span>
      </span>
    </div>
  ),
  'date-picker': (
    <div className={`${SURFACE} flex w-40 items-center gap-2 px-2.5 py-1.5`}>
      <CalendarDays className={`size-3.5 ${MUTED}`} />
      <span>2026-12-30</span>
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
  'desktop-notification': (
    <div className={`${SURFACE} flex w-48 gap-2.5 p-3 shadow-lg`}>
      <Bell className="mt-0.5 size-4 shrink-0" />
      <span className="flex flex-1 flex-col gap-1">
        <span className="font-medium">Export finished</span>
        <span className={MUTED}>24 photos are ready.</span>
      </span>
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
  diff: (
    <div className={`${SURFACE} w-48 overflow-hidden py-1.5 font-mono`}>
      <span className={`flex gap-3 px-3 py-1 ${MUTED}`}>
        <span className="w-2" /> [server]
      </span>
      <span className="flex gap-3 bg-red-600/10 px-3 py-1 text-red-700 dark:bg-red-400/15 dark:text-red-400">
        <span className="w-2">-</span> port = 80
      </span>
      <span className="flex gap-3 bg-green-600/10 px-3 py-1 text-green-800 dark:bg-green-400/15 dark:text-green-400">
        <span className="w-2">+</span> port = 8080
      </span>
    </div>
  ),
  dock: (
    <div className={`${SURFACE} flex h-28 w-52 overflow-hidden`}>
      <div className="flex w-16 flex-col gap-2 border-r">
        <span className="border-b bg-fd-muted px-2 py-1 font-medium">Files</span>
        <span className={`${LINE} mx-2`} />
        <span className={`${LINE} mr-5 ml-2`} />
      </div>
      <div className="flex flex-1 flex-col">
        <span className="border-b bg-fd-muted px-2 py-1 font-medium">Editor</span>
        <span className="flex-1" />
        <span className="border-y bg-fd-muted px-2 py-1 font-medium">Terminal</span>
        <span className={`${LINE} m-2 w-1/2`} />
      </div>
    </div>
  ),
  'document-tabs': (
    <div className={`${SURFACE} w-52 overflow-hidden`}>
      <div className="flex border-b bg-fd-muted">
        <span className="flex items-center gap-2 border-r bg-fd-background px-2.5 py-1.5 font-medium">
          main.rs <X className="size-3" />
        </span>
        <span className={`flex items-center gap-2 border-r px-2.5 py-1.5 ${MUTED}`}>
          theme.rs <X className="size-3" />
        </span>
      </div>
      <div className="flex flex-col gap-2 p-3">
        <span className={`${LINE} w-3/4`} />
        <span className={`${LINE} w-1/2`} />
      </div>
    </div>
  ),
  drawer: (
    <div className="flex h-24 w-44 flex-col justify-end overflow-hidden rounded-lg border bg-fd-foreground/10">
      <div className="flex flex-col gap-2 rounded-t-xl border-t bg-fd-background p-3">
        <span className="mx-auto h-1 w-8 rounded-full bg-fd-foreground/20" />
        <span className="font-medium">Daily goal</span>
        <span className={`${LINE} w-2/3`} />
      </div>
    </div>
  ),
  'dropdown-button': (
    <div className="flex gap-px">
      <span className={`rounded-l-lg px-3 py-1.5 font-medium ${PRIMARY}`}>Merge</span>
      <span className={`flex items-center rounded-r-lg px-2 ${PRIMARY}`}>
        <ChevronDown className="size-3" />
      </span>
    </div>
  ),
  'dropdown-menu': (
    <div className="flex flex-col items-start gap-1">
      <span className={`${SURFACE} flex items-center gap-1 px-2 py-1 font-medium`}>
        File
        <ChevronDown className="size-3" />
      </span>
      <div className={`${SURFACE} flex w-32 flex-col p-1 shadow-sm`}>
        <span className="rounded bg-fd-muted px-2 py-0.5">Rename</span>
        <span className="px-2 py-0.5">Duplicate</span>
      </div>
    </div>
  ),
  dropzone: (
    <div className="flex w-44 flex-col items-center gap-2 rounded-lg border border-dashed bg-fd-background p-4">
      <Upload className="size-4" />
      <span className="font-medium">Drop files here</span>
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
  'file-field': (
    <div className={`${SURFACE} flex w-44 items-center gap-2 px-2.5 py-1.5`}>
      <Folder className={`size-3.5 ${MUTED}`} />
      .../photos/exported
    </div>
  ),
  'find-bar': (
    <div className={`${SURFACE} flex items-center gap-2 px-2.5 py-1.5 shadow-sm`}>
      <Search className={`size-3.5 ${MUTED}`} />
      theme
      <span className={MUTED}>2 of 12</span>
      <ChevronDown className="size-3.5 rotate-180" />
      <ChevronDown className="size-3.5" />
      <X className="size-3.5" />
    </div>
  ),
  form: (
    <div className="flex w-44 flex-col gap-2.5">
      <span className="font-medium">Name</span>
      <span className={`${SURFACE} px-2.5 py-1.5`}>Ana Souza</span>
      <span className="flex items-center gap-2">
        <span className={`size-4 rounded-sm p-0.5 ${PRIMARY}`}>
          <Check className="size-3" />
        </span>
        Accept the terms
      </span>
      <span className={`${SOLID} self-start`}>Submit</span>
    </div>
  ),
  'grid-layout': (
    <div className="grid h-28 w-48 grid-cols-3 grid-rows-2 gap-2">
      <span className={`${SURFACE} col-span-2 flex items-start gap-1 p-2 font-medium`}>
        <GripVertical className="size-3.5" /> Sales
      </span>
      <span className={`${SURFACE} p-2`}>
        <span className={`${LINE} block w-4/5`} />
      </span>
      <span className={`${SURFACE} p-2`}>
        <span className={`${LINE} block w-3/5`} />
      </span>
      <span className={`${SURFACE} col-span-2 p-2`}>
        <span className={`${LINE} block w-1/2`} />
      </span>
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
  'hover-card': (
    <div className="flex flex-col items-center gap-1.5">
      <span className="font-medium underline underline-offset-4">Ana Souza</span>
      <div className={`${SURFACE} flex w-40 items-center gap-2 p-2.5 shadow-sm`}>
        <span className="size-7 rounded-full bg-fd-foreground/10" />
        <div className="flex flex-1 flex-col gap-1.5">
          <span className={`${LINE} w-full`} />
          <span className={`${LINE} w-2/3`} />
        </div>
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
  image: (
    <div className={`${SURFACE} grid h-20 w-32 place-items-center bg-fd-muted`}>
      <ImageIcon className={`size-6 ${MUTED}`} />
    </div>
  ),
  input: (
    <div className={`${SURFACE} flex w-44 items-center px-2.5 py-1.5`}>
      New project
      <span className="ml-px h-4 w-px bg-fd-foreground" />
    </div>
  ),
  'input-group': (
    <div className={`${SURFACE} flex w-44 items-center gap-2 px-2.5 py-1.5`}>
      <Search className={`size-3.5 ${MUTED}`} />
      <span className={MUTED}>Search</span>
      <span className="ml-auto rounded bg-fd-muted px-1.5 font-medium">K</span>
    </div>
  ),
  'input-otp': (
    <div className="flex items-center gap-2 text-sm font-medium">
      <span className={`${SURFACE} flex divide-x`}>
        <span className="px-2.5 py-1.5">4</span>
        <span className="px-2.5 py-1.5">0</span>
        <span className="px-2.5 py-1.5">7</span>
      </span>
      <Minus className={`size-3 ${MUTED}`} />
      <span className={`${SURFACE} flex divide-x`}>
        <span className="px-2.5 py-1.5">1</span>
        <span className="w-7" />
        <span className="w-7" />
      </span>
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
  'selectable-text': (
    <div className="flex w-48 flex-col items-start gap-1 font-medium">
      <span>
        Select <span className="bg-primary/20">any text</span>
      </span>
      <span>
        <span className="bg-primary/20">and copy</span> it
      </span>
    </div>
  ),
  label: (
    <div className="flex w-44 flex-col gap-1.5">
      <span className="font-medium">Project name</span>
      <span className={`${SURFACE} h-8`} />
    </div>
  ),
  link: <span className="text-sm font-medium underline underline-offset-4">Read the guide</span>,
  'list-box': (
    <div className={`${SURFACE} flex w-40 flex-col p-1`}>
      <span className={`px-2 py-1 ${MUTED}`}>Folders</span>
      <span className="rounded-md bg-fd-foreground/10 px-2 py-1 font-medium">Inbox</span>
      <span className="px-2 py-1">Drafts</span>
      <span className="px-2 py-1">Sent</span>
    </div>
  ),
  'live-region': (
    <div className="flex w-44 flex-col gap-2">
      <span className={`${SURFACE} px-2.5 py-1.5`}>ap</span>
      <span className={MUTED}>2 fruits</span>
    </div>
  ),
  markdown: (
    <div className="flex w-44 flex-col gap-2">
      <span className="text-base leading-none font-semibold"># Notes</span>
      <span>
        Now with <strong>tables</strong> and <span className="underline">links</span>
      </span>
      <span className="rounded-md bg-fd-muted px-2 py-1 font-mono">cargo run</span>
    </div>
  ),
  marker: (
    <div className={`flex w-44 items-center gap-3 ${MUTED}`}>
      <span className="h-px flex-1 bg-fd-border" />
      Today
      <span className="h-px flex-1 bg-fd-border" />
    </div>
  ),
  menubar: (
    <div className="flex w-44 flex-col gap-1">
      <div className={`${SURFACE} flex p-0.5 font-medium`}>
        <span className="rounded-md bg-fd-foreground/10 px-2.5 py-1">File</span>
        <span className="px-2.5 py-1">Edit</span>
        <span className="px-2.5 py-1">View</span>
      </div>
      <div className={`${SURFACE} flex w-32 flex-col p-1 shadow-sm`}>
        <span className="px-2 py-1">New file</span>
        <span className="px-2 py-1">Save</span>
      </div>
    </div>
  ),
  message: (
    <div className="flex items-end gap-2">
      <span className="grid size-7 place-items-center rounded-full bg-fd-foreground/10">AS</span>
      <span className="flex flex-col gap-1">
        <span className={MUTED}>Ana Souza</span>
        <span className="rounded-2xl bg-fd-muted px-3 py-1.5">See you tomorrow</span>
      </span>
    </div>
  ),
  'message-scroller': (
    <div
      className={`${SURFACE} relative flex h-24 w-44 flex-col justify-end gap-1.5 overflow-hidden p-2`}
    >
      <span className="mr-auto rounded-2xl bg-fd-muted px-3 py-1">Did it build?</span>
      <span className={`${PRIMARY} ml-auto rounded-2xl px-3 py-1`}>Just now</span>
      <span className="mr-auto rounded-2xl bg-fd-muted px-3 py-1">Great</span>
      <span className={`${SURFACE} absolute bottom-2 left-1/2 rounded-full p-1 shadow-sm`}>
        <ChevronDown className="size-3" />
      </span>
    </div>
  ),
  'nav-stack': (
    <div className={`${SURFACE} flex w-44 flex-col gap-3 p-3`}>
      <span className={`flex items-center gap-1 ${MUTED}`}>
        <ChevronRight className="size-3.5 rotate-180" /> Account
      </span>
      <span className="text-base leading-none font-semibold">Security</span>
      <span className="flex items-center justify-between rounded-md border px-2.5 py-1.5">
        Devices <ChevronRight className="size-3.5" />
      </span>
    </div>
  ),
  'navigation-menu': (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1 font-medium">
        <span className="px-2 py-1">Home</span>
        <span className="flex items-center gap-1 rounded-md bg-fd-muted px-2 py-1">
          Library <ChevronDown className="size-3 rotate-180" />
        </span>
      </div>
      <div className={`${SURFACE} ml-10 flex w-32 flex-col gap-1 p-2.5 shadow-sm`}>
        <span className="font-medium">Albums</span>
        <span className={MUTED}>What you saved</span>
      </div>
    </div>
  ),
  'notification-center': (
    <div className={`${SURFACE} flex w-48 flex-col divide-y`}>
      <span className="flex items-center gap-2 px-3 py-2 font-medium">
        <CircleAlert className="size-4 shrink-0" />
        <span className="flex-1">Deploy failed</span>
        <span className="size-1.5 rounded-full bg-fd-primary" />
      </span>
      <span className={`flex items-center gap-2 px-3 py-2 ${MUTED}`}>
        <Bell className="size-4 shrink-0" />
        Ana joined
      </span>
    </div>
  ),
  'number-input': (
    <div className={`${SURFACE} flex w-32 items-center gap-2.5 px-2.5 py-1.5`}>
      <span className="mr-auto">5</span>
      <Minus className="size-3.5" />
      <Plus className="size-3.5" />
    </div>
  ),
  pagination: (
    <div className="flex items-center gap-1 font-medium">
      <ChevronRight className="size-4 rotate-180" />
      <span className="px-2.5 py-1.5">1</span>
      <span className={`${SURFACE} px-2.5 py-1.5`}>2</span>
      <span className="px-2.5 py-1.5">3</span>
      <ChevronRight className="size-4" />
    </div>
  ),
  'pie-chart': (
    <div className="grid size-20 place-items-center rounded-full bg-[conic-gradient(#257DE0_0_48%,#F47230_48%_80%,#00B894_80%)]">
      <span className="size-11 rounded-full bg-fd-background" />
    </div>
  ),
  popover: (
    <div className="flex flex-col items-center gap-1.5">
      <span className={`${SURFACE} px-2.5 py-1 font-medium`}>Dimensions</span>
      <div className={`${SURFACE} flex w-36 flex-col gap-1.5 p-2 shadow-sm`}>
        <span className="font-medium">Width</span>
        <span className="rounded-md border px-2 py-0.5">100%</span>
      </div>
    </div>
  ),
  progress: (
    <div className="h-2 w-44 overflow-hidden rounded-full bg-fd-foreground/15">
      <div className="h-full w-3/5 rounded-full bg-fd-primary" />
    </div>
  ),
  'prompt-input': (
    <div className={`${SURFACE} flex w-48 flex-col gap-4 p-2.5`}>
      <span className={MUTED}>Ask anything</span>
      <span className="flex items-center justify-between">
        <Paperclip className="size-3.5" />
        <span className={`${PRIMARY} rounded-md p-1`}>
          <ArrowUp className="size-3.5" />
        </span>
      </span>
    </div>
  ),
  'property-grid': (
    <div className={`${SURFACE} flex w-48 flex-col gap-2 p-3`}>
      <span className="flex items-center gap-1 font-medium">
        <ChevronDown className="size-3.5" /> Size
      </span>
      <span className="flex items-center justify-between">
        <span className={MUTED}>Width</span>
        <span className="w-20 rounded-md border px-2 py-0.5">320</span>
      </span>
      <span className="flex items-center justify-between">
        <span className={MUTED}>Height</span>
        <span className="w-20 rounded-md border px-2 py-0.5">180</span>
      </span>
    </div>
  ),
  questionnaire: (
    <div className="flex w-44 flex-col gap-1.5">
      <span className={MUTED}>Question 1 of 3</span>
      <span className="rounded-lg border bg-fd-muted px-2.5 py-1.5">
        <Radio on label="A site" />
      </span>
      <span className={`${SURFACE} px-2.5 py-1.5`}>
        <Radio label="An app" />
      </span>
    </div>
  ),
  'radio-group': (
    <div className="flex flex-col gap-2.5 font-medium">
      <Radio on label="Everyone" />
      <Radio label="Only my team" />
    </div>
  ),
  rating: (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={`size-5 ${star < 5 ? 'fill-current' : MUTED}`} />
      ))}
    </div>
  ),
  resizable: (
    <div className={`${SURFACE} flex h-24 w-44`}>
      <div className="flex w-14 flex-col gap-2 p-3">
        <span className={LINE} />
        <span className={LINE} />
      </div>
      <span className="relative w-px bg-fd-border">
        <span className="absolute top-1/2 -left-1 h-5 w-2 -translate-y-1/2 rounded-sm border bg-fd-muted" />
      </span>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <span className={LINE} />
        <span className={`${LINE} w-2/3`} />
      </div>
    </div>
  ),
  'scroll-area': (
    <div className={`${SURFACE} flex h-24 w-36 justify-between overflow-hidden p-1`}>
      <div className="flex flex-col divide-y px-2">
        <span className="py-1.5">Version 1.40</span>
        <span className="py-1.5">Version 1.39</span>
        <span className="py-1.5">Version 1.38</span>
      </div>
      <span className="h-8 w-1.5 rounded-full bg-fd-foreground/20" />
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
  settings: (
    <div className={`${SURFACE} flex w-52 overflow-hidden`}>
      <div className="flex flex-col gap-1 border-r p-2">
        <span className="rounded bg-fd-muted px-2 py-0.5 font-medium">General</span>
        <span className={`px-2 py-0.5 ${MUTED}`}>Editor</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3">
        <span className="flex items-center justify-between">
          <span className={`${LINE} w-10`} />
          <span className="flex h-4 w-7 justify-end rounded-full bg-fd-primary p-0.5">
            <span className="size-3 rounded-full bg-fd-background" />
          </span>
        </span>
        <span className="flex items-center justify-between">
          <span className={`${LINE} w-8`} />
          <span className="flex h-4 w-7 rounded-full bg-fd-foreground/20 p-0.5">
            <span className="size-3 rounded-full bg-fd-background" />
          </span>
        </span>
      </div>
    </div>
  ),
  sheet: (
    <div className="flex h-24 w-44 justify-end overflow-hidden rounded-lg border bg-fd-foreground/15">
      <div className="flex w-24 flex-col gap-2 bg-fd-background p-2.5">
        <span className="font-medium">Edit profile</span>
        <span className={`${LINE} w-full`} />
        <span className={`mt-auto rounded-md py-1 text-center font-medium ${PRIMARY}`}>Save</span>
      </div>
    </div>
  ),
  shimmer: (
    <span className="bg-linear-to-r from-fd-foreground/30 via-fd-foreground to-fd-foreground/30 bg-clip-text text-sm font-medium text-transparent">
      Thinking...
    </span>
  ),
  'shortcut-input': (
    <div className={`${SURFACE} flex w-44 items-center gap-1 px-2.5 py-1.5`}>
      {['Ctrl', 'Shift', 'P'].map((key) => (
        <span key={key} className="rounded-md border bg-fd-muted px-1.5 py-0.5 font-medium">
          {key}
        </span>
      ))}
      <X className={`ml-auto size-3.5 ${MUTED}`} />
    </div>
  ),
  sidebar: (
    <div className={`${SURFACE} flex h-28 w-48 overflow-hidden`}>
      <div className="flex w-22 flex-col gap-0.5 border-r bg-fd-muted p-1.5">
        <span className="flex items-center gap-1.5 rounded-md bg-fd-foreground/10 px-1.5 py-1 font-medium">
          <Mail className="size-3" /> Inbox
        </span>
        <span className="flex items-center gap-1.5 px-1.5 py-1">
          <Star className="size-3" /> Starred
        </span>
        <span className="flex items-center gap-1.5 px-1.5 py-1">
          <Folder className="size-3" /> Archive
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <span className={LINE} />
        <span className={`${LINE} w-2/3`} />
      </div>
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
  sortable: (
    <div className="flex w-40 flex-col gap-1.5 font-medium">
      <span className={`${SURFACE} flex items-center gap-2 px-2 py-1.5`}>
        <GripVertical className={`size-3.5 ${MUTED}`} /> Write
      </span>
      <span className="h-0.5 rounded-full bg-fd-primary" />
      <span className={`${SURFACE} flex items-center gap-2 px-2 py-1.5`}>
        <GripVertical className={`size-3.5 ${MUTED}`} /> Review
      </span>
    </div>
  ),
  spinner: <LoaderCircle className="size-7" />,
  status: (
    <div className="flex items-center gap-4 font-medium">
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-green-700 dark:bg-green-400" /> Online
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-amber-700 dark:bg-amber-400" /> Away
      </span>
    </div>
  ),
  'status-bar': (
    <div className={`${SURFACE} flex h-24 w-52 flex-col overflow-hidden`}>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <span className={`${LINE} w-3/4`} />
        <span className={`${LINE} w-1/2`} />
      </div>
      <div className={`flex items-center gap-1.5 border-t bg-fd-muted px-2 py-1 ${MUTED}`}>
        <GitBranch className="size-3" /> main
        <span className="ml-auto">Ln 12, Col 4</span>
      </div>
    </div>
  ),
  stepper: (
    <div className="flex items-center gap-1.5 font-medium">
      <span className={`grid size-6 place-items-center rounded-full ${PRIMARY}`}>
        <Check className="size-3.5" />
      </span>
      <span className="h-px w-6 bg-fd-foreground" />
      <span className={`grid size-6 place-items-center rounded-full ${PRIMARY}`}>2</span>
      <span className="h-px w-6 bg-fd-border" />
      <span className="grid size-6 place-items-center rounded-full border">3</span>
    </div>
  ),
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
        <span className="px-2.5 py-1">Billing</span>
      </div>
      <span className={`${LINE} w-full`} />
      <span className={`${LINE} w-2/3`} />
    </div>
  ),
  textarea: (
    <div className={`${SURFACE} flex h-16 w-44 flex-col gap-2 p-2.5`}>
      <span>Thanks for the help!</span>
      <span className="h-3.5 w-px bg-fd-foreground" />
    </div>
  ),
  'time-field': (
    <div className={`${SURFACE} flex items-center px-2.5 py-1.5 text-sm`}>
      <span className={`${PRIMARY} rounded px-0.5`}>09</span>:<span className="px-0.5">30</span>
      <span className={`ml-1 ${MUTED}`}>AM</span>
    </div>
  ),
  'title-bar': (
    <div className={`${SURFACE} w-52 overflow-hidden`}>
      <div className="flex items-center gap-2 border-b px-2.5 py-1.5 font-medium">
        Acme
        <span className={`ml-auto flex items-center gap-2 ${MUTED}`}>
          <Minus className="size-3" />
          <span className="size-2.5 border border-current" />
          <X className="size-3" />
        </span>
      </div>
      <div className="flex flex-col gap-2 p-3">
        <span className={`${LINE} w-3/4`} />
        <span className={`${LINE} w-1/2`} />
      </div>
    </div>
  ),
  toast: (
    <div className={`${SURFACE} flex w-48 items-center gap-2 px-3 py-2.5 shadow-sm`}>
      <CircleCheck className="size-4" />
      <span className="font-medium">Changes saved</span>
      <X className={`ml-auto size-3.5 ${MUTED}`} />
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
  'tool-window': (
    <div className={`${SURFACE} w-32 shadow-lg`}>
      <span className="flex items-center justify-between border-b px-2.5 py-1.5 font-medium">
        Colors <X className={`size-3 ${MUTED}`} />
      </span>
      <span className="grid grid-cols-4 gap-1.5 p-2.5">
        <span className="aspect-square rounded bg-[#257DE0]" />
        <span className="aspect-square rounded bg-[#F47230]" />
        <span className="aspect-square rounded bg-[#00B894]" />
        <span className="aspect-square rounded bg-[#F2A600]" />
      </span>
    </div>
  ),
  toolbar: (
    <div className={`${SURFACE} flex items-center gap-1 p-1`}>
      <span className="rounded-md p-1.5">
        <Plus className="size-3.5" />
      </span>
      <span className="rounded-md bg-fd-foreground/10 p-1.5">
        <Folder className="size-3.5" />
      </span>
      <span className="rounded-md p-1.5">
        <Copy className="size-3.5" />
      </span>
      <span className="mx-1 h-4 w-px bg-fd-border" />
      <span className="rounded-md p-1.5">
        <Search className="size-3.5" />
      </span>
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
  trace: (
    <div className="flex w-44 flex-col gap-2">
      <span className="flex items-center gap-2">
        <Search className={`size-3.5 ${MUTED}`} /> Searched the project
      </span>
      <span className="flex items-center gap-2">
        <CircleCheck className={`size-3.5 ${MUTED}`} /> Ran the linter
      </span>
      <span className="flex items-center gap-2">
        <LoaderCircle className={`size-3.5 ${MUTED}`} /> Changing the theme
      </span>
    </div>
  ),
  tree: (
    <div className="flex w-36 flex-col gap-0.5">
      <span className="flex items-center gap-1.5 px-1.5 py-1 font-medium">
        <ChevronDown className="size-3.5" /> src
      </span>
      <span className="rounded-md bg-fd-foreground/10 py-1 pl-6.5">main.rs</span>
      <span className="py-1 pl-6.5">theme.rs</span>
      <span className="flex items-center gap-1.5 px-1.5 py-1 font-medium">
        <ChevronRight className="size-3.5" /> tests
      </span>
    </div>
  ),
  typography: (
    <div className="flex w-44 flex-col gap-2">
      <span className="text-lg leading-none font-semibold">Release notes</span>
      <span className={`${LINE} w-full`} />
      <span className={`${LINE} w-5/6`} />
      <span className={`${LINE} w-2/3`} />
    </div>
  ),
  'virtual-list': (
    <div className={`${SURFACE} flex h-24 w-40 justify-between overflow-hidden p-1`}>
      <div className="flex flex-1 flex-col">
        <span className="px-2 py-1">Row 4,997</span>
        <span className="rounded-md bg-fd-foreground/10 px-2 py-1 font-medium">Row 4,998</span>
        <span className="px-2 py-1">Row 4,999</span>
        <span className="px-2 py-1">Row 5,000</span>
      </div>
      <span className="mt-9 ml-1 h-5 w-1.5 rounded-full bg-fd-foreground/20" />
    </div>
  ),
  'window-frame': (
    <div className="rounded-xl border bg-fd-background shadow-lg">
      <div className="flex h-22 w-44 flex-col gap-2 p-3">
        <span className="flex items-center justify-between font-medium">
          Window <X className={`size-3 ${MUTED}`} />
        </span>
        <span className={`${LINE} w-3/4`} />
        <span className={`${LINE} w-1/2`} />
      </div>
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
