import type { ClubEvent } from '../data/types';
import { formatShortDate, formatTimeRange } from '../data/format';
import { Button } from './Button';
import { Card, Label } from './Card';

type EventCardProps = {
  event: ClubEvent;
  /** Footer line under the description (the outline shows "All skill levels welcome"). */
  note?: string;
  className?: string;
};

export function EventCard({ event, note, className }: EventCardProps) {
  const time = formatTimeRange(event.startTime, event.endTime);
  return (
    <Card as="article" className={className}>
      <Label>
        {event.type} · {formatShortDate(event.date)}
        {time && ` · ${time}`}
      </Label>
      <h3 className="mt-3 font-sans text-lg font-semibold text-ink">{event.title}</h3>
      {event.location && <p className="mt-1 text-sm text-ink-subtle">{event.location}</p>}
      <p className="mt-2 flex-1 text-sm text-ink-muted">{event.description}</p>
      {(note || event.signupUrl) && (
        <div className="mt-5 flex items-center justify-between gap-3 text-sm">
          {note && <span className="text-brand">{note}</span>}
          {event.signupUrl && (
            <Button variant="link" size="sm" href={event.signupUrl} className="ml-auto">
              Sign up →
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
