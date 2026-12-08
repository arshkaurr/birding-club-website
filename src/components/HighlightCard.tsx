import type { Highlight } from '../data/types';
import { formatShortDate } from '../data/format';
import { Button } from './Button';
import { Card, Label } from './Card';
import { PhotoPlaceholder } from './PhotoPlaceholder';

type HighlightCardProps = {
  highlight: Highlight;
  /** Text for the link under the summary. */
  linkLabel?: string;
  className?: string;
};

/** Image, kind/date label, title, summary, optional link. */
export function HighlightCard({
  highlight,
  linkLabel = 'Read more →',
  className,
}: HighlightCardProps) {
  return (
    <Card as="article" padded={false} className={className}>
      <div className="aspect-[4/3] bg-mist">
        {highlight.imageUrl ? (
          <img
            src={highlight.imageUrl}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        ) : (
          <PhotoPlaceholder label={highlight.title} className="h-full rounded-none border-0" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <Label>
          {highlight.kind} · {formatShortDate(highlight.date)}
        </Label>
        <h3 className="mt-2 font-sans text-base font-semibold text-ink">{highlight.title}</h3>
        <p className="mt-1 flex-1 text-sm text-ink-muted">{highlight.summary}</p>
        {highlight.linkUrl && (
          <Button variant="link" size="sm" href={highlight.linkUrl} className="mt-3 self-start">
            {linkLabel}
          </Button>
        )}
      </div>
    </Card>
  );
}
