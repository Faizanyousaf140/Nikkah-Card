# Baraat invitation QA

## Confirmed content

The invitation uses initial capitals for both names, Raza and Zunaira. The heading is Baraat Invitation, and the event is Baraat & Nikah Celebration. The contact is Muhammad Tanveer at 0300-7281820.

The date formatter confirmed Friday, 19 March 2027. The event runs from 8:00 PM to 10:00 PM Pakistan time, with Arrival of Guests at 8:00 PM, Dinner at 9:00 PM, and Rukhsati at 10:00 PM.

## Verification

| Check | Result |
|---|---|
| Readiness, lint, TypeScript and production build | Passed. All required event details are configured. |
| Responsive layout | Chromium passed at 360 × 740, 390 × 844, 412 × 915, 768 × 1024 and 1440 × 900. WebKit passed the opening and timeline checks at 390 × 844. |
| Envelope and date | Mobile and desktop animation frames confirmed that the letter starts in the pocket, clears the open flap, and expands before navigation. WebKit playback moved focus to the card heading. Touch scratching and the keyboard fallback revealed 19 March 2027. Reduced-motion and script-free navigation passed. |
| Sound | With autoplay blocked in Chromium, the paper sound played once after a first envelope tap and after a first scratch gesture. |
| Nasheed | The 38.1-second closing blessings from Muhammad Al Muqit's supplied *Wedding* video start after the paper sound. Chromium and WebKit passed playback, mute, and resume. Chromium also passed with AAC blocked and MP3 selected. The browser requested the track only after interaction. |
| Timeline | Arrival, Dinner and Rukhsati appeared one at a time in both scroll directions. The 10:00 PM label is smaller than the earlier times. The full schedule remains readable in print and with JavaScript disabled. |
| Directions and contact | View Location uses the supplied Google Maps URL. The short link resolved to the Kareem Palace Marquee destination. Muhammad Tanveer appears before the underlined phone link, which resolves to tel:+923007281820. |
| Calendar | The downloaded baraat.ics and the Google Calendar link both use 15:00 to 17:00 UTC on 19 March 2027, corresponding to 8:00 to 10:00 PM in Pakistan. |
| Print and share preview | The A4 export fits on one page with the hosts, title-case names, times, schedule, venue, and contact. The 1200 × 630 share image also uses Raza and Zunaira. |

The browser checks used desktop and mobile viewports. Real-device WhatsApp checks are pending.
