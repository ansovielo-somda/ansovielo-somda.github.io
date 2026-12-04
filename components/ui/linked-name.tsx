import { Fragment } from "react";
import type { LinkedName as LinkedNameValue, Organisation } from "@/lib/types";
import { cn } from "@/lib/utils";

type LinkedNameProps = { value: LinkedNameValue; className?: string };

/** A name that opens its page in a new tab when it has one, plain text otherwise. */
export function LinkedName({ value, className }: LinkedNameProps) {
  if (!value.url) return <span className={className}>{value.name}</span>;
  return (
    <a
      href={value.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("underline decoration-current/30 decoration-1 underline-offset-[3px] transition-colors duration-200 hover:decoration-current", className)}
    >
      {value.name}
    </a>
  );
}

/** "University, Unit, City" with each part linked to its page when it has one. */
export function OrganisationLine({ organisation }: { organisation: Organisation }) {
  const parts: LinkedNameValue[] = [organisation, ...(organisation.unit ? [organisation.unit] : []), { name: organisation.city }];
  return parts.map((part, index) => (
    <Fragment key={part.name}>
      {index > 0 && ", "}
      <LinkedName value={part} />
    </Fragment>
  ));
}

/** "A, B and C" with each name linked to its page when it has one. */
export function LinkedNameList({ names }: { names: LinkedNameValue[] }) {
  return names.map((name, index) => (
    <Fragment key={name.name}>
      {index > 0 && (index === names.length - 1 ? " and " : ", ")}
      <LinkedName value={name} />
    </Fragment>
  ));
}
