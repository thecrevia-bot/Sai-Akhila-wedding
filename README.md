# Sai Krishna & Akhila — Wedding Invitation Website

A responsive Next.js wedding invitation with a luxury traditional Telugu-inspired ivory, antique-gold and deep-green theme. The invitation is hosted by the groom's parents, Gogu Durga & Shankar Yadav.

## Included
- Mobile-responsive invitation landing page
- Groom's parents shown as the hosts
- Couple and both families introduction
- Live countdown to the wedding ceremony
- Separate wedding ceremony and reception event cards
- Google Maps search links for both venues (verify exact pins before sharing)
- WhatsApp RSVP placeholder
- Optional background music button
- Vercel-ready Next.js project

## Event details
- Wedding: 12 February 2027, 11:06 AM — Meghana Convention, Keesara
- Reception: 14 February 2027, 7:00 PM onwards — Akshaya Convention, Boduppal

## Update details
Open `data/site.json` to edit names, dates, times, venue details, map links, host wording and RSVP number. Add the RSVP WhatsApp number with country code and digits only (example: `919876543210`). Until added, the site displays an RSVP-coming-soon message.

## Run locally
Install Node.js 20 or later, then run:
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Publish free on Vercel
1. Create a GitHub account and a Vercel account.
2. Create a GitHub repository and upload the contents of this folder.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Keep Framework Preset as **Next.js** and click **Deploy**.
5. Vercel will provide a free `vercel.app` address.

## Photos and music
The hero currently uses a temporary Unsplash wedding photo. Replace the image URL for `.hero` in `app/globals.css` with a photo you have permission to use. For a local photo, place it in `public/` and use `url('/your-photo.jpg')`.

For music, place a licensed MP3 at `public/music.mp3`; the config already points to `/music.mp3`. Playback starts only after a visitor taps Play.

## Before sharing
- Verify both Google Maps venue pins.
- Add the RSVP WhatsApp number if you want guests to confirm through WhatsApp.
- Replace the temporary hero photo with your own wedding/couple photo if desired.
- Test links and layout on both iPhone and Android.
- Countdown is based on 12 February 2027 at 11:06 AM IST.
