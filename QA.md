# Baraat invitation QA

## Confirmed content

The invitation uses ZUNAIRA from the supplied name and wording. Raza appears as RAZA in the formal invitation. The heading is Baraat Invitation, and the event is Baraat & Nikah Celebration. The contact is Muhammad Tanveer at 0300-7281820.

The date formatter confirmed Friday, 19 March 2027. The event runs from 8:00 PM to 10:00 PM Pakistan time, with Arrival of Guests at 8:00 PM, Dinner at 9:00 PM, and Rukhsati at 10:00 PM.

## Verification

| Check | Result |
|---|---|
| Readiness, lint, TypeScript and production build | Passed. All required event details are configured. |
| Responsive layout | Chromium passed at 360 × 740, 390 × 844, 412 × 915, 768 × 1024 and 1440 × 900. WebKit passed at 412 × 915. |
| Envelope and date | The envelope opens and scrolls to the heading. Touch scratching and the Show date keyboard fallback revealed 19 March 2027. Reduced-motion and script-free reading passed. |
| Sound and timeline | With autoplay blocked in Chromium, the paper sound played once after a first envelope tap and after a first scratch gesture. The schedule highlight followed arrival, dinner and Rukhsati in both directions. |
| Directions and contact | View Location uses the supplied Google Maps URL. The short link resolved to the Kareem Palace Marquee destination. The contact link resolves to tel:+923007281820. |
| Calendar | The downloaded baraat.ics and the Google Calendar link both use 15:00 to 17:00 UTC on 19 March 2027, corresponding to 8:00 to 10:00 PM in Pakistan. |
| Print and share preview | The A4 export fits on one page with the hosts, names, times, schedule, venue, and contact. The Open Graph image is 1200 × 630 with the Baraat title, names, and date. |

The conversion was verified locally. Deployment and real-device WhatsApp checks were outside this review.
