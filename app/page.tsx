import Image from "next/image";
import { ceremonyDate, invitation } from "../invitation";
import CeremonySchedule from "./ceremony-schedule";
import InvitationEntrance from "./invitation-entrance";
import ScratchDate from "./scratch-date";

function Divider() {
  return <div className="ornament-divider" aria-hidden="true"><span /></div>;
}

function PaperFrame() {
  return (
    <>
      <div className="card-frame" aria-hidden="true" />
      <div className="card-arch" aria-hidden="true" />
      <div className="card-corner card-corner-top" aria-hidden="true" />
      <div className="card-corner card-corner-bottom" aria-hidden="true" />
      <Image className="floral floral-top" src="/art/rose-corner.webp" width={720} height={720} alt="" loading="eager" unoptimized />
      <Image className="floral floral-bottom" src="/art/rose-corner.webp" width={720} height={720} alt="" loading="eager" unoptimized />
    </>
  );
}

function CeremonyDate() {
  if (!ceremonyDate) return null;

  return (
    <>
      <Divider />
      <div className="ceremony">
        <p className="small-heading ceremony-heading">{invitation.ceremony.label}</p>
        <ScratchDate label={invitation.scratchDate.label} keyboardLabel={invitation.scratchDate.keyboardLabel}>
          <time className="ceremony-date" dateTime={ceremonyDate.iso}>
            <span className="sr-only">{ceremonyDate.full}</span>
            <span className="date-grid" aria-hidden="true">
              <span className="date-side">{ceremonyDate.weekday}</span>
              <span className="date-day">{ceremonyDate.day}</span>
              <span className="date-side">{ceremonyDate.month}</span>
            </span>
            <span className="date-year" aria-hidden="true">{ceremonyDate.year}</span>
          </time>
        </ScratchDate>
      </div>
    </>
  );
}

function VenueDetails() {
  const { ceremony, location } = invitation;

  return (
    <section className="location" aria-labelledby="location-heading" data-scroll-reveal>
      <h2 className="section-heading" id="location-heading">{location.title}</h2>
      {(ceremony.venueName || ceremony.address) && (
        <div className="venue">
          {ceremony.venueName && <p className="venue-name">{ceremony.venueName}</p>}
          {ceremony.address && <p className="venue-address">{ceremony.address}</p>}
        </div>
      )}
      {ceremony.mapsUrl ? (
        <a className="directions" href={ceremony.mapsUrl} target="_blank" rel="noopener noreferrer">
          {location.directions}<span aria-hidden="true">↗</span>
        </a>
      ) : (
        <>
          <button className="directions" type="button" disabled aria-describedby="map-pending">{location.directions}</button>
          <p className="details-note" id="map-pending">{location.pending}</p>
        </>
      )}
    </section>
  );
}

export default function InvitationPage() {
  const { couple, title, verse, message, personalMessage, closing, openLabel, scrollLabel, openingSound } = invitation;

  return (
    <InvitationEntrance soundSrc={openingSound} title={title} groom={couple.groom} bride={couple.bride} openLabel={openLabel} scrollLabel={scrollLabel}>
      <article className="invitation-article" aria-labelledby="invitation-heading">
        <section id="invitation" className="invitation-card invitation-sheet" aria-labelledby="invitation-heading" tabIndex={-1} data-scroll-reveal>
          <PaperFrame />
          <div className="invitation-content">
            <figure className="verse">
              <span className="geometric-star" aria-hidden="true" />
              <blockquote>
                <p className="verse-arabic" lang="ar" dir="rtl">{verse.arabic}</p>
                <p className="verse-translation">“{verse.translation}”</p>
              </blockquote>
              <figcaption>{verse.reference}</figcaption>
            </figure>

            <Divider />
            <header className="invitation-header">
              <h2 id="invitation-heading" className="small-heading">{title}</h2>
              <p className="invitation-copy">{message}</p>
              <p className="couple-names">
                <span>{couple.groom}</span>{" "}
                <span className="ampersand">&amp;</span>{" "}
                <span>{couple.bride}</span>
              </p>
            </header>

            <CeremonyDate />
          </div>
        </section>

        <section className="invitation-card details-sheet" aria-label="Ceremony details">
          <PaperFrame />
          <div className="invitation-content">
            <CeremonySchedule events={invitation.schedule} title={invitation.scheduleTitle} pendingNote={invitation.scheduleNote} />
            <Divider />
            <VenueDetails />
            <Divider />
            <footer className="closing" data-scroll-reveal>
              <p className="invitation-copy">{personalMessage}</p>
              <p className="salutation">{closing.salutation}</p>
              <p className="signature">{closing.signature}</p>
              <span className="geometric-star closing-star" aria-hidden="true" />
            </footer>
          </div>
        </section>
      </article>
    </InvitationEntrance>
  );
}
