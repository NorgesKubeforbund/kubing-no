function EventIcons({ eventIds }: { eventIds: Array<string | number> }) {
  return (
    <span className="flex flex-row flex-wrap gap-1 text-[0.85em] text-neutral-800">
      {eventIds.map((eventId) =>
        <span key={eventId} className={`cubing-icon event-${eventId}`} title={String(eventId)} />
      )}
    </span>
  );
}

export default EventIcons;
