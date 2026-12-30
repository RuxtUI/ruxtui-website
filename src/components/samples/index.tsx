import {
  Builds,
  CommandPalette,
  Controls,
  DiskSpace,
  DropFolder,
  EditorSettings,
  Memory,
  Menus,
  Month,
  NewProject,
  Notifications,
  ProjectFolder,
  ReleaseSize,
  Team,
} from './cards';
import styles from './samples.module.css';
import wall from './wall.module.css';

/** Columns of the wall. A column appears when the page has room for all of it. */
const COLUMNS = [
  { className: 'flex', cards: [Controls, Menus, DiskSpace] },
  { className: 'hidden min-[42rem]:flex', cards: [Builds, ReleaseSize, Team] },
  { className: 'hidden min-[63rem]:flex', cards: [NewProject, EditorSettings] },
  { className: 'hidden min-[84rem]:flex', cards: [CommandPalette, Month, ProjectFolder] },
  { className: 'hidden min-[105rem]:flex', cards: [DropFolder, Notifications, Memory] },
];

const COLUMN = 'w-full max-w-104 flex-col gap-6 min-[42rem]:w-78 min-[42rem]:shrink-0';

/** Lines in each outline that fills the sides of the wall. */
const OUTLINES = [4, 6, 3, 5, 4];
const LINES = ['w-[70%]', 'w-[45%]', 'h-8 w-full', 'w-3/5', 'w-[85%]', 'w-1/2'];

function OutlineColumn() {
  return (
    <div className="hidden w-78 shrink-0 flex-col gap-6 pt-6 opacity-60 min-[42rem]:flex">
      {OUTLINES.map((count, index) => (
        <div key={index} className="flex flex-col gap-3 rounded-[14px] border p-4">
          {LINES.slice(0, count).map((line) => (
            <span key={line} className={`h-3.5 rounded-md bg-fd-foreground/7 ${line}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Drawings of the components in use, from one side of the page to the other. */
export function SampleWall() {
  return (
    <div
      aria-hidden
      className={`relative flex h-208 w-full items-start justify-center gap-6 overflow-hidden px-4 pt-18 min-[42rem]:h-264 min-[42rem]:px-0 ${styles.theme} ${wall.wall}`}
    >
      <OutlineColumn />
      <OutlineColumn />
      {COLUMNS.map(({ className, cards }, index) => (
        <div key={index} className={`${COLUMN} ${className}`}>
          {cards.map((Sample, position) => (
            <Sample key={position} />
          ))}
        </div>
      ))}
      <OutlineColumn />
      <OutlineColumn />
    </div>
  );
}

const ALL = [
  Builds,
  Controls,
  CommandPalette,
  Menus,
  DiskSpace,
  NewProject,
  ReleaseSize,
  EditorSettings,
  Month,
  Notifications,
  Team,
  ProjectFolder,
  Memory,
  DropFolder,
];

/** Every drawing, in as many columns as fit. */
export function SampleColumns() {
  return (
    <div aria-hidden className="columns-[18rem] gap-6">
      {ALL.map((Sample, index) => (
        <div key={index} className="break-inside-avoid pb-6">
          <Sample />
        </div>
      ))}
    </div>
  );
}
