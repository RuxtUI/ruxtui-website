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
