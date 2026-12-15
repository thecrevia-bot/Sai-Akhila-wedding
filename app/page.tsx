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
    }, 2600);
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
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: 0.7, delay: opening ? 1.8 : 0 }}
        >
          {/* Celebration confetti */}
          <div className="celebration-confetti">
            {Array.from({ length: 36 }, (_, i) => (
              <motion.span
                key={i}
                className={`confetti-piece confetti-${i % 4}`}
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0 }}
                animate={opening ? {
                  opacity: [0, 1, 1, 0],
                  x: Math.cos(i * 1.7) * (100 + (i % 5) * 35),
                  y: Math.sin(i * 1.7) * 100 + 180 + (i % 4) * 35,
                  rotate: 360 + i * 25,
                  scale: [0, 1, 1, 0.6]
                } : {}}
                transition={{
                  duration: 1.8,
                  delay: 0.05 + (i % 8) * 0.025,
                  ease: "easeOut"
                }}
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: "42%"
                }}
              />
            ))}
          </div>

          <div className="opening-content">

            {/* Modern invitation envelope */}
            <motion.div
              className="luxury-envelope"
              initial={{ opacity: 0, y: 25, scale: 0.94 }}
              animate={{
                opacity: 1,
                y: opening ? -25 : 0,
                scale: opening ? 1.04 : 1
              }}
              transition={{ duration: 0.9 }}
            >
              <div className="envelope-back" />

              <motion.div
                className="envelope-insert"
                animate={opening ? {
                  y: -175,
                  opacity: [1, 1, 0],
                  scale: [1, 1, 0.98]
                } : {
                  y: 0,
                  opacity: 0,
                  scale: 1
                }}
                transition={{
                  duration: 1.25,
                  delay: opening ? 0.65 : 0,
                  ease: "easeInOut"
                }}
              >
                <span className="insert-monogram">S <em>&</em> A</span>
                <span className="insert-date">12 · 02 · 2027</span>
              </motion.div>

              <div className="envelope-pocket" />

              <motion.div
                className="envelope-flap"
                animate={{ rotateX: opening ? -170 : 0 }}
                transition={{
                  duration: 0.9,
                  delay: opening ? 0.45 : 0,
                  ease: "easeInOut"
                }}
              />

              {/* Champagne-gold ribbon */}
              <motion.div
                className="ribbon ribbon-vertical"
                animate={opening ? {
                  opacity: 0,
                  scaleY: 0.2,
                  y: 35
                } : {}}
                transition={{ duration: 0.55, ease: "easeIn" }}
              />

              <motion.div
                className="ribbon ribbon-horizontal"
                animate={opening ? {
                  opacity: 0,
                  scaleX: 0.2
                } : {}}
                transition={{ duration: 0.55, ease: "easeIn" }}
              />

              {/* Wax seal */}
              <motion.div
                className="luxury-wax-seal"
                animate={opening ? {
                  opacity: 0,
                  scale: 0.2,
                  rotate: 45,
                  y: 15
                } : {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  y: 0
                }}
                transition={{ duration: 0.55 }}
              >
                S <span>&</span> A
              </motion.div>
            </motion.div>

            {/* Minimal invitation typography */}
            <motion.div
              className="opening-details"
              animate={opening ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p className="opening-caption">
                With the blessings of our families
              </p>

              <p className="opening-date">
                12 FEBRUARY 2027
              </p>

              <motion.button
                className="open-invitation"
                onClick={openInvitation}
                disabled={opening}
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.97 }}
              >
                {opening ? "Opening your invitation..." : "OPEN INVITATION"}
              </motion.button>

              <p className="opening-footer">
                An Auspicious Beginning
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}

      <main style={{ display: opened ? "block" : "none" }}>
       {opened && (
  <div className="flower-shower" aria-hidden="true">
    {Array.from({ length: 18 }, (_, i) => (
      <div
        key={i}
        className="falling-flower"
        style={{
          left: `${(i * 37) % 98}%`,
          width: `${9 + (i % 5) * 2}px`,
          animationDuration: `${10 + (i % 7) * 2}s`,
          animationDelay: `-${i * 1.8}s`,
          opacity: 0.45 + (i % 4) * 0.1,
        }}
      >
        <svg viewBox="0 0 30 30" width="100%">
          {Array.from({ length: 5 }, (_, j) => (
            <ellipse
              key={j}
              cx="15"
              cy="8"
              rx="4.5"
              ry="7"
              fill={i % 3 === 0 ? "#EBC4BD" : "#FFF4DC"}
              transform={`rotate(${j * 72} 15 15)`}
            />
          ))}
          <circle cx="15" cy="15" r="3" fill="#C9A05C" />
        </svg>
      </div>
    ))}
  </div>
)}
        <nav className="nav">
        <a href="#home" className="brand">S <span>&</span> A</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu /></button>
        <div className={`navlinks ${menuOpen ? "show" : ""}`}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Hosts</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Celebrations</a>
          <a href="#venue" onClick={() => setMenuOpen(false)}>Venue</a>
          <a href="#rsvp" onClick={() => setMenuOpen(false)}>RSVP</a>
        </div>
        <button className="music" onClick={toggleMusic}>{playing ? <Pause size={15}/> : <Play size={15}/>} <span>{playing ? "Pause music" : "Play music"}</span></button>
      </nav>

      <section className="hero" id="home">
  <div className="hero-overlay" />

  <motion.div
    className="hero-content"
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, delay: 0.3 }}
  >
<div className="eyebrow">
  <Flower2 size={15} />
  శ్రీరస్తు | శుభమస్తు
  <Flower2 size={15} />
</div>

<p className="small-script">With the blessings of our elders</p>

    <motion.h1
  initial="hidden"
  animate={opened ? "visible" : "hidden"}
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.35,
      },
    },
  }}
>
  <motion.span
    className="hero-name hero-groom"
    variants={{
      hidden: { opacity: 0, y: 35 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: "easeOut" },
      },
    }}
  >
    {site.couple.groom}
  </motion.span>

  <motion.em
    className="hero-ampersand"
    variants={{
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.6 },
      },
    }}
  >
    weds
  </motion.em>

  <motion.span
    className="hero-name hero-bride"
    variants={{
      hidden: { opacity: 0, y: 35 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: "easeOut" },
      },
    }}
  >
    {site.couple.bride}
  </motion.span>
</motion.h1>

    <div className="ornament">
      <span /> ❖ <span />
    </div>

    <p className="hero-date">{site.wedding.displayDate}</p>
  </motion.div>

</section>

       <motion.section
  className="hosts section"
  id="story"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <p className="kicker">A CORDIAL INVITATION</p>

  <h2 className="hosts-parents">
  <span>Gogu Durga</span>
  <em>&amp;</em>
  <span>Shankar Yadav</span>
</h2>

  <div className="ornament dark">
    <span /> ❖ <span />
  </div>

  <p className="hosts-message">
    With immense joy and the blessings of the Almighty,
    we cordially invite you to grace the wedding ceremony
    of our beloved youngest son
  </p>

  <h3 className="hosts-name">{site.couple.groom}</h3>

  <p className="hosts-with">with</p>

  <h3 className="hosts-name">{site.couple.bride}</h3>

  <div className="hosts-family">
  <span className="daughter-label">Daughter of</span>
  <h4 className="bride-parents">
    Saadam Laxmi <em>&amp;</em> Ramu Yadav
  </h4>
</div>

  <div className="ornament dark">
    <span /> ❖ <span />
  </div>

  <p className="hosts-message">
    We seek your gracious presence, blessings and best wishes
    as they embark on their new journey together.
  </p>
</motion.section>

      <motion.section
  className="count-section"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1 }}
>
        <p className="kicker light">THE COUNTDOWN BEGINS</p>
        <h2>Counting Down to Forever</h2>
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
        <p className="kicker">THE WEDDING FESTIVITIES</p>
        <h2>Two Special Occasions</h2>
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
              <button
  type="button"
  className="outline-button"
  onClick={() => {
    document
      .getElementById(`venue-${event.number}`)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  }}
>
  View location
</button>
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
  <p className="kicker">CELEBRATE WITH US</p>
  <h2>Our Celebration Venues</h2>

  <div className="venue-grid">
    {site.events.map((event) => (
      <div
        className="venue-panel"
        key={event.number}
        id={`venue-${event.number}`}
      >
        <MapPin size={27} />
        <p className="venue-event-label">{event.title}</p>
        <h3>{event.venue}</h3>
        <p>{event.address}</p>
        <a
          className="gold-button"
          href={event.mapsUrl}
          target="_blank"
          rel="noreferrer"
        >
          Get directions
        </a>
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
        <p className="kicker light">YOUR PRESENCE IS OUR GREATEST BLESSING</p>
        <h2>We Look Forward to Celebrating With You</h2>
        <p>We would be delighted to have you join us on our special day.</p>
        {site.rsvp.whatsappNumber && !site.rsvp.whatsappNumber.includes("X") ? (
          <a className="gold-button" href={`https://wa.me/${site.rsvp.whatsappNumber}?text=${encodeURIComponent(site.rsvp.message)}`} target="_blank" rel="noreferrer">Confirm on WhatsApp</a>
        ) : (
          <p className="rsvp-pending">RSVP contact details will be shared soon.</p>
        )}
      </motion.section>

      <footer>
  <div className="footer-monogram">S <span>&amp;</span> A</div>

  <p>
    With love and blessings · {site.couple.groom} &amp; {site.couple.bride}
  </p>

  <small>{site.wedding.displayDate}</small>

  {/* TheCrevia branding */}
  <div className="creator-credit">
    <p>
      Designed &amp; Crafted by <strong>TheCrevia</strong>
    </p>

    <div className="creator-contact">
      <a href="mailto:thecrevia@gmail.com">
        Email Us
      </a>

      <span className="creator-divider">|</span>

      <a href="tel:+919059809192">
        Call Us
      </a>
    </div>
  </div>
</footer>
</main>
</>
);
}
