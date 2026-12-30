import {
  ArrowRight,
  Bug,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Copy,
  FilePlus,
  FileText,
  Folder,
  FolderOpen,
  GitBranch,
  Moon,
  Package,
  PanelLeft,
  Play,
  Plus,
  Save,
  Search,
  Settings,
  SquareTerminal,
  Trash2,
  type LucideIcon,
} from 'lucide-react';

import { Badge, Button, Card, CardHeader, Select, TextArea, TextField, Toggle } from './parts';
import styles from './samples.module.css';
import { SizeSlider } from './slider';

export function Controls() {
  return (
    <Card>
      <div className={styles.content}>
        <div className="flex flex-wrap gap-2">
          <Button>
            Button
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <span className={styles.withIcon}>
          <Search className="left-2.5 size-4" />
          <input
            type="search"
            tabIndex={-1}
            placeholder="Search"
            className={`pl-8.5! ${styles.input}`}
          />
        </span>
        <TextArea placeholder="Message" />
        <div className="flex flex-wrap gap-2">
          <Badge>Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Failed</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className={styles.joined}>
            <Button variant="outline">Merge</Button>
            <Button variant="outline">
              <ChevronDown className="size-4" />
            </Button>
          </span>
          <Toggle kind="switch" label="Autosave" on />
        </div>
      </div>
    </Card>
  );
}

interface MenuEntry {
  Icon: LucideIcon;
  label: string;
  keys?: string;
  active?: boolean;
}

function MenuItem({ Icon, label, keys, active = false }: MenuEntry) {
  return (
    <div data-active={active} className={styles.menuItem}>
      <Icon className="size-4 shrink-0" />
      {label}
      {keys && <span className={`ml-auto whitespace-nowrap ${styles.small}`}>{keys}</span>}
    </div>
  );
}

const MENUS: { title: string; items: MenuEntry[] }[] = [
  {
    title: 'File',
    items: [
      { Icon: FilePlus, label: 'New file' },
      { Icon: FolderOpen, label: 'Open', active: true },
      { Icon: Save, label: 'Save' },
      { Icon: Copy, label: 'Copy path' },
      { Icon: Settings, label: 'Settings' },
    ],
  },
  {
    title: 'Run',
    items: [
      { Icon: Play, label: 'Run', active: true },
      { Icon: Bug, label: 'Debug' },
      { Icon: SquareTerminal, label: 'Terminal' },
      { Icon: Package, label: 'Crates' },
      { Icon: GitBranch, label: 'Branches' },
    ],
  },
];

export function Menus() {
  return (
    <div className="flex gap-3">
      {MENUS.map(({ title, items }) => (
        <Card key={title} className="min-w-0 flex-1">
          <div className="flex flex-col gap-0.5 px-2 pt-3.5 pb-2.5">
            <p className={`mb-1 px-2 ${styles.small}`}>{title}</p>
            {items.map((item) => (
              <MenuItem key={item.label} {...item} />
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

const DISK = [
  { name: 'Build files', size: '18.4 GB', percent: 74 },
  { name: 'Crates', size: '3.1 GB', percent: 28 },
  { name: 'Toolchains', size: '2.2 GB', percent: 19 },
];

export function DiskSpace() {
  return (
    <Card>
      <CardHeader title="Disk space" text="What your projects take on this computer" />
      <div className={styles.content}>
        {DISK.map(({ name, size, percent }) => (
          <div key={name} className="flex flex-col gap-2">
            <div className="flex justify-between">
              <span>{name}</span>
              <span>{size}</span>
            </div>
            <div className={styles.progress}>
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full">
          <Trash2 className="size-4" />
          Clean build files
        </Button>
      </div>
    </Card>
  );
}

function Bars({ values, height }: { values: [string, number][]; height: number }) {
  const top = Math.max(...values.map(([, value]) => value));
  return (
    <div className="flex items-end gap-2">
      {values.map(([name, value]) => (
        <div key={name} className={`flex flex-1 flex-col items-center gap-1 ${styles.small}`}>
          <span
            className={styles.bar}
            style={{ height: (value / top) * height, opacity: 0.35 + (value / top) * 0.65 }}
          />
          {name}
        </div>
      ))}
    </div>
  );
}

const BUILDS: [string, number][] = [
  ['Mon', 12],
  ['Tue', 19],
  ['Wed', 15],
  ['Thu', 24],
  ['Fri', 21],
  ['Sat', 6],
  ['Sun', 4],
];

export function Builds() {
  return (
    <Card>
      <CardHeader title="Builds this week" text="101 builds, 3 more than last week" />
      <div className={styles.content}>
        <Bars values={BUILDS} height={150} />
        <div className="flex gap-2">
          <div className={`flex-1 ${styles.tile}`}>
            <p className={styles.small}>Average time</p>
            <p className="font-medium">42 seconds</p>
          </div>
          <div className={`flex-1 ${styles.tile}`}>
            <p className={styles.small}>Passed</p>
            <p className="font-medium">97 of 101</p>
          </div>
        </div>
        <Button className="w-full">Open the report</Button>
      </div>
    </Card>
  );
}

const PARTS = [
  ['Program', '6.9 MB'],
  ['Fonts', '1.1 MB'],
  ['Icons', '0.6 MB'],
];

export function ReleaseSize() {
  return (
    <Card>
      <div className={styles.content}>
        <p className={styles.muted}>notes-app 1.4.0</p>
        <div className="flex items-center gap-2">
          <span className="text-3xl font-medium">8.6 MB</span>
          <Badge variant="secondary">
            <CircleCheck className="size-3" />
            Ready
          </Badge>
        </div>
        <div className={styles.divided}>
          {PARTS.map(([name, size]) => (
            <div key={name} className="flex justify-between py-2">
              <span className={styles.muted}>{name}</span>
              <span className="font-medium">{size}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

const TEAM = [
  { initials: 'AS', name: 'Ana Souza', role: 'Owner' },
  { initials: 'LM', name: 'Leo Martins', role: 'Can edit' },
  { initials: 'MC', name: 'Mia Chen', role: 'Can view' },
];

export function Team() {
  return (
    <Card>
      <CardHeader
        title="Team"
        text="Three people can open this project"
        action={
          <Button variant="outline" className="h-7! px-1.5!">
            <Plus className="size-4" />
          </Button>
        }
      />
      <div className={styles.content}>
        {TEAM.map(({ initials, name, role }) => (
          <div key={name} className="flex items-center gap-3">
            <span className={styles.avatar}>{initials}</span>
            <div>
              <p className="font-medium">{name}</p>
              <p className={styles.muted}>{role}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function NewProject() {
  return (
    <Card>
      <CardHeader title="New project" text="It gets a folder, a manifest and a window" />
      <div className={styles.content}>
        <TextField label="Name" placeholder="my-app" />
        <TextField label="Folder" defaultValue="~/code" />
        <Select label="Template" options={['Desktop app', 'Library', 'Command line']} />
        <Toggle kind="checkbox" label="Start a Git repository" on />
      </div>
      <div className={styles.footer}>
        <Button>Create</Button>
        <Button variant="outline">Cancel</Button>
      </div>
    </Card>
  );
}

export function EditorSettings() {
  return (
    <Card>
      <CardHeader title="Editor" text="How your files look and what it skips" />
      <div className={styles.content}>
        <Select label="Font" options={['Geist Mono', 'JetBrains Mono', 'Fira Code']} />
        <SizeSlider />
        <Toggle kind="switch" label="Wrap long lines" on />
        <TextArea label="Files to ignore" defaultValue="target, *.log" />
        <Button className="w-full">Save</Button>
      </div>
    </Card>
  );
}

const COMMANDS: { title: string; items: MenuEntry[] }[] = [
  {
    title: 'Files',
    items: [
      { Icon: FilePlus, label: 'New file', keys: 'Ctrl N', active: true },
      { Icon: Folder, label: 'Open folder', keys: 'Ctrl O' },
      { Icon: Save, label: 'Save all', keys: 'Ctrl Shift S' },
    ],
  },
  {
    title: 'View',
    items: [
      { Icon: PanelLeft, label: 'Side panel', keys: 'Ctrl B' },
      { Icon: Moon, label: 'Dark theme', keys: 'Ctrl Shift D' },
    ],
  },
];

export function CommandPalette() {
  return (
    <Card>
      <div className={styles.divided}>
        <p className={`flex items-center gap-2 px-3.5 py-2.75 ${styles.muted}`}>
          <Search className="size-4" />
          Type a command
        </p>
        <div className="px-1.5 pt-1 pb-2">
          {COMMANDS.map(({ title, items }) => (
            <div key={title}>
              <p className={`px-2 pt-2 pb-1 ${styles.small}`}>{title}</p>
              {items.map((item) => (
                <MenuItem key={item.label} {...item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const DAYS = Array.from({ length: 31 }, (_, index) => index + 1);

export function Month() {
  return (
    <Card>
      <div className={styles.content}>
        <div className="flex items-center justify-between font-medium">
          <ChevronLeft className={`size-4 ${styles.muted}`} />
          December 2026
          <ChevronRight className={`size-4 ${styles.muted}`} />
        </div>
        <div className="grid grid-cols-7 gap-y-0.5 text-center tabular-nums">
          {WEEKDAYS.map((day) => (
            <span key={day} className={`${styles.day} ${styles.muted}`}>
              {day}
            </span>
          ))}
          {DAYS.map((day) => (
            <span
              key={day}
              data-today={day === 30}
              className={`${styles.day} ${day === 1 ? 'col-start-2' : ''}`}
            >
              {day}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

const FILES = [
  { Icon: Folder, name: 'src', note: '14 files' },
  { Icon: Folder, name: 'assets', note: 'Icons and fonts' },
  { Icon: FileText, name: 'Cargo.toml', note: 'Changed today' },
];

export function ProjectFolder() {
  return (
    <Card>
      <div className={styles.content}>
        <p className={`flex items-center gap-1.5 ${styles.muted}`}>
          Home
          <ChevronRight className="size-3.5" />
          code
          <ChevronRight className="size-3.5" />
          <span className="font-medium text-(--s-text)">notes-app</span>
        </p>
        {FILES.map(({ Icon, name, note }) => (
          <div key={name} className={`flex items-center gap-3 ${styles.tile}`}>
            <Icon className="size-4" />
            <div className="flex-1">
              <p className="font-medium">{name}</p>
              <p className={styles.muted}>{note}</p>
            </div>
            <ChevronRight className="size-4" />
          </div>
        ))}
      </div>
    </Card>
  );
}

export function DropFolder() {
  return (
    <Card>
      <div className="flex flex-col items-center gap-1 px-5 py-8 text-center">
        <span className={`mb-2.5 ${styles.icon}`}>
          <FolderOpen className="size-5" />
        </span>
        <p className={styles.title}>Open a folder</p>
        <p className={`mb-3.5 ${styles.muted}`}>Drop it here, or pick one from this computer.</p>
        <Button>Choose folder</Button>
      </div>
    </Card>
  );
}

const NOTICES = [
  { label: 'Failed builds', text: 'When a build stops with an error.', on: true },
  { label: 'New versions', text: 'When a crate you use is updated.', on: true },
  { label: 'Mentions', text: 'When someone writes your name.' },
  { label: 'Weekly summary', text: 'Every Monday, in the morning.' },
];

export function Notifications() {
  return (
    <Card>
      <CardHeader title="Notifications" text="Choose what you hear about" />
      <div className={styles.content}>
        {NOTICES.map(({ label, text, on }) => (
          <div key={label}>
            <Toggle kind="checkbox" label={label} on={on} />
            <p className={`pl-6 ${styles.muted}`}>{text}</p>
          </div>
        ))}
        <Button className="w-full">Save</Button>
      </div>
    </Card>
  );
}

const MEMORY: [string, number][] = [
  ['9h', 22],
  ['10h', 48],
  ['11h', 61],
  ['12h', 35],
  ['13h', 40],
  ['14h', 72],
  ['15h', 66],
  ['16h', 58],
];

export function Memory() {
  return (
    <Card>
      <CardHeader title="Memory" text="Peak of 72% at 14h" />
      <div className={styles.content}>
        <Bars values={MEMORY} height={120} />
      </div>
    </Card>
  );
}
