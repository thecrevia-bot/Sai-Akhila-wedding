 "use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, CalendarDays, Heart, Music2, Pause, Play, Clock, Flower2, Menu } from "lucide-react";
import site from "../data/site.json";

function Countdown() {
  const target = new Date(site.wedding.isoDate).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const distance = Math.max(0, target - now);
  const units = [
    ["Days", Math.floor(distance / 86400000)],
    ["Hours", Math.floor((distance / 3600000) % 24)],
    ["Minutes", Math.floor((distance / 60000) % 60)],
    ["Seconds", Math.floor((distance / 1000) % 60)]
  ] as const;
  return <div className="countdown">{units.map(([label, value]) => <div className="timebox" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}</div>;
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const player = new Audio(site.music.src);
    player.loop = true;
    setAudio(player);
    return () => { player.pause(); };
  }, []);
 
  const openInvitation = async () => {
    setOpening(true);

    if (audio) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }

    setTimeout(() => {
      setOpened(true);
    }, 2200);
  };

  const toggleMusic = async () => {
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        alert("Add your music file to public/music.mp3 and update data/site.json.");
      }
    }
  };

  return (
    <>
      {!opened && (
        <motion.div
          className="opening-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="envelope"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.div
  className="envelope-flap"
  animate={{ rotateX: opening ? -180 : 0 }}
  transition={{ duration: 1, ease: "easeInOut" }}
/>

<motion.div
  className="invitation-card"
  animate={{
    y: opening ? -150 : 0,
    opacity: opening ? 1 : 0
  }}
  transition={{
    duration: 1.2,
    delay: opening ? 0.5 : 0
  }}
>
  <span>S & A</span>
  <p>Wedding Invitation</p>
  <small>12 February 2027</small>
</motion.div> 

<motion.div
  className="envelope-monogram"
  animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.04, 1] }}
  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
>
  S & A
</motion.div>
<motion.div
  className="wax-seal"
  animate={opening ? {
    opacity: 0,
    scale: 0.3,
    y: 20
  } : {
    opacity: 1,
    scale: 1,
    y: 0
  }}
  transition={{ duration: 0.6 }}
>
  S ♥ A
</motion.div>
          </motion.div>

          <p className="opening-caption">
            Together with our families
          </p>

          <motion.h2
  className="opening-title"
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 0.5 }}
>
  Wedding Invitation
</motion.h2>

          <motion.button
            className="open-invitation"
            onClick={openInvitation}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Tap to Open the Invitation
          </motion.button>
        </motion.div>
      )}

      <main style={{ display: opened ? "block" : "none" }}>
        <nav className="nav">
        <a href="#home" className="brand">S <span>&</span> A</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu /></button>
        <div className={`navlinks ${menuOpen ? "show" : ""}`}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Celebrations</a>
          <a href="#venue" onClick={() => setMenuOpen(false)}>Venue</a>
          <a href="#rsvp" onClick={() => setMenuOpen(false)}>RSVP</a>
        </div>
        <button className="music" onClick={toggleMusic}>{playing ? <Pause size={15}/> : <Play size={15}/>} <span>{playing ? "Pause music" : "Play music"}</span></button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-overlay" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <div className="eyebrow"><Flower2 size={15}/> A UNION OF TWO FAMILIES <Flower2 size={15}/></div>
          <p className="small-script">With the blessings of our elders</p>
          

<motion.h1
  initial="hidden"
  animate={opened ? "visible" : "hidden"}
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.35,
        delayChildren: 0.5
      }
    }
  }}
>
  <motion.span
    style={{ display: "inline-block" }}
    variants={{
      hidden: { opacity: 0, y: 35 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: "easeOut" }
      }
    }}
  >
    {site.couple.groom}
  </motion.span>

  <motion.em
    style={{ display: "inline-block", margin: "0 12px" }}
    variants={{
      hidden: { opacity: 0, scale: 0.3 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8 }
      }
    }}
  >
    &
  </motion.em>

  <motion.span
    style={{ display: "inline-block" }}
    variants={{
      hidden: { opacity: 0, y: 35 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: "easeOut" }
      }
    }}
  >
    {site.couple.bride}
  </motion.span>
</motion.h1>
          <div className="ornament"><span /> ❖ <span /></div>
          <p className="hero-subtitle">Together with our families,<br /> we cordially invite you to celebrate our wedding</p>
          <p className="hero-date">{site.wedding.displayDate}</p>
        </motion.div>
        <div className="hero-bottom">॥ शुभमस्तु ॥</div>
      </section>

      <motion.section
  className="intro section"
  id="story"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1 }}
>
        <p className="kicker">THE BEGINNING OF FOREVER</p>
        <h2>Two hearts, one beautiful journey</h2>
        <div className="ornament dark"><span /> ❖ <span /></div>
        <p className="host-invitation">{site.invitation.hostLine}</p><p className="intro-copy">{site.couple.message}</p>
        <div className="family-grid">
          <div><span className="family-label">GROOM’S FAMILY</span><h3>{site.couple.groom}</h3><p>{site.families.groom}</p></div>
          <div className="ampersand">✧</div>
          <div><span className="family-label">BRIDE’S FAMILY</span><h3>{site.couple.bride}</h3><p>{site.families.bride}</p></div>
        </div>
      </motion.section>

      <motion.section
  className="count-section"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1 }}
>
        <p className="kicker light">THE COUNTDOWN BEGINS</p>
        <h2>Until we say “I do”</h2>
        <Countdown />
      </motion.section>

      <motion.section
  className="events section"
  id="events"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.15 }}
  transition={{ duration: 1 }}
>
        <p className="kicker">SAVE THE DATE</p>
        <h2>Our celebrations</h2>
        <div className="ornament dark"><span /> ❖ <span /></div>
        <div className="event-grid">
          {site.events.map((event) => (
            <motion.article
  className="event-card"
  key={event.number}
  whileHover={{ y: -10, scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  transition={{ duration: 0.3 }}
>
              <div className="event-top"><span>{event.number}</span><Flower2 /></div>
              <p className="kicker">{event.eyebrow}</p>
              <h3>{event.title}</h3>
              <p className="event-date"><CalendarDays size={17}/>{event.date}</p>
              <p className="event-time"><Clock size={17}/>{event.time}</p>
              <p className="event-venue"><MapPin size={17}/>{event.venue}</p>
              <a className="outline-button" href={event.mapsUrl} target="_blank" rel="noreferrer">View location</a>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
  className="venue section"
  id="venue"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1 }}
>
        <p className="kicker">JOIN US</p>
        <h2>Find your way to us</h2>
        <div className="venue-grid">
          {site.events.map((event) => (
            <div className="venue-panel" key={event.number}>
              <MapPin size={27}/>
              <p className="venue-event-label">{event.title}</p>
              <h3>{event.venue}</h3>
              <p>{event.address}</p>
              <a className="gold-button" href={event.mapsUrl} target="_blank" rel="noreferrer">Get directions</a>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
  className="rsvp section"
  id="rsvp"
  initial={{ opacity: 0, y: 40, scale: 0.98 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1.2 }}
>
        <Heart size={26}/>
        <p className="kicker light">YOUR PRESENCE IS OUR PRESENT</p>
        <h2>We can't wait to celebrate with you</h2>
        <p>Please let our family know if you will be joining us.</p>
        {site.rsvp.whatsappNumber && !site.rsvp.whatsappNumber.includes("X") ? (
          <a className="gold-button" href={`https://wa.me/${site.rsvp.whatsappNumber}?text=${encodeURIComponent(site.rsvp.message)}`} target="_blank" rel="noreferrer">Confirm on WhatsApp</a>
        ) : (
          <p className="rsvp-pending">RSVP contact details will be shared soon.</p>
        )}
      </motion.section>

      <footer>
        <div className="footer-monogram">S <span>&</span> A</div>
        <p>Made with love · {site.couple.groom} & {site.couple.bride}</p>
        <small>{site.wedding.displayDate}</small>
      </footer>
    </main>
    </>
  );
}
