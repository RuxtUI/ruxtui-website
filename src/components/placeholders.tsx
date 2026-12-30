import { ChevronDown } from 'lucide-react';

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
