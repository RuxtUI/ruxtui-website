import { Check, ChevronDown } from 'lucide-react';

const BAR = 'rounded-md bg-fd-foreground/8';

function Lines({ widths }: { widths: string[] }) {
  return widths.map((width, index) => <div key={index} className={`h-3 ${BAR} ${width}`} />);
}

function Panel({ height, widths }: { height: string; widths: string[] }) {
  return (
    <div className={`flex flex-col gap-4 rounded-xl border bg-fd-card p-4 ${height}`}>
      <Lines widths={widths} />
    </div>
  );
}

/** The outline of the overview example, at the sizes it has when it runs. */
export function WallPlaceholder() {
  return (
    <div className="mx-auto flex h-full max-w-[908px] gap-6 p-6">
      <div className="flex flex-1 flex-col gap-6">
        <Panel
          height="h-[366px]"
          widths={['w-1/3', 'w-2/3', 'w-1/5', 'w-full', 'w-1/4', 'w-full', 'w-2/5']}
        />
        <Panel height="h-[186px]" widths={['w-1/4', 'w-1/2', 'w-full', 'w-1/3']} />
      </div>
      <div className="hidden flex-1 flex-col gap-6 md:flex">
        <Panel height="h-[230px]" widths={['w-1/4', 'w-1/2', 'w-full', 'w-full', 'w-full']} />
        <Panel height="h-[182px]" widths={['w-1/3', 'w-1/2', 'w-2/5', 'w-1/3']} />
      </div>
    </div>
  );
}

/** The card example as it looks before anyone touches it, for screens that wait for a tap. */
export function CardPlaceholder() {
  return (
    <div className="flex h-full items-center p-6 text-left text-sm">
      <div className="mx-auto w-full max-w-96 overflow-hidden rounded-[14px] border bg-fd-card">
        <div className="flex flex-col gap-4 p-4">
          <div>
            <p className="text-base leading-6 font-medium">New project</p>
            <p className="mt-1 text-fd-muted-foreground">Choose a name to get started</p>
          </div>
          <div className="flex flex-col gap-2 font-medium">
            Name
            <span className="rounded-lg border px-2.5 py-1.5 leading-5 font-normal text-fd-muted-foreground">
              my-app
            </span>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <span className="rounded-sm bg-fd-primary p-0.5 text-fd-primary-foreground">
              <Check className="size-3" />
            </span>
            Private project
          </div>
        </div>
        <div className="flex gap-2 border-t bg-fd-muted/50 p-4 font-medium">
          <span className="rounded-lg bg-fd-primary px-2.5 py-1.5 leading-5 text-fd-primary-foreground">
            Create
          </span>
          <span className="rounded-lg border px-2.5 py-1.5 leading-5">Reset</span>
        </div>
      </div>
    </div>
  );
}

/** The form example at rest. It takes its colors from the parent, whose theme is not the one of the site. */
export function FormPlaceholder() {
  return (
    <div className="mx-auto flex h-full max-w-[408px] flex-col gap-5 p-6 text-left text-sm font-medium">
      <div className="flex flex-col gap-2">
        Name
        <span className="rounded-lg border border-current/15 px-2.5 py-1.5 leading-5 font-normal">
          <span className="opacity-65">Acme</span>
        </span>
      </div>
      <div className="flex flex-col gap-2">
        Region
        <span className="flex items-center justify-between rounded-lg border border-current/15 px-2.5 py-1.5 leading-5 font-normal">
          <span className="opacity-65">Choose a region</span>
          <ChevronDown className="size-4 opacity-65" />
        </span>
        <span className="font-normal opacity-65">It cannot be changed later.</span>
      </div>
      <div className="flex flex-col gap-2">
        Access
        <span className="flex items-center gap-2">
          <span className="size-4 rounded-full border-5 border-current" />
          Invited people
        </span>
        <span className="flex items-center gap-2">
          <span className="size-4 rounded-full border border-current/15" />
          Anyone with the link
        </span>
      </div>
      <div className="flex flex-col gap-3.5">
        Seats: 5
        <span className="h-1 rounded-full bg-current/15">
          <span className="block h-full w-[22%] rounded-full bg-current" />
        </span>
      </div>
    </div>
  );
}
