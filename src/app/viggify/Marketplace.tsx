import { useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react/ssr";
import styles from "./market.module.css";

function Nav({ slug }: { slug: string }) {
  return (
    <header>
      <a href="#home">VIGGIFY</a>
      <a href="#about" aria-current={["about", "faq"].includes(slug)}>
        About Us
      </a>
      <a
        href="#explore"
        aria-current={["explore", "workshops", "profile", "course"].includes(
          slug,
        )}
      >
        EXPLORE
      </a>
      <a href="#user">Login</a>
      <a href="#enroll">Enroll As Talent</a>
    </header>
  );
}

function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer>
      <div>
        <b>CONTACT US</b>+99 999 999 999
        <br />
        Contact@viggify.com<a href="#explore">Find a Coach</a>
      </div>
      <div>
        <b>CUSTOMER SERVICE</b>
        <a href="#contact">Contact Us</a>
        <a href="#book">Ordering & Payment</a>
        <a href="#user">Calendar</a>
        <a href="#contact">Help</a>
        <a href="#faq">FAQ</a>
      </div>
      <div>
        <b>INFORMATION</b>
        <a href="#about">About Us</a>
        <a href="#enroll">Work With Us</a>Privacy Policy
        <br />
        Terms & Conditions
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <strong>Subscribe to Viggify Shots via Email</strong>
        <p>
          Excepteur sint occaecat cupidatat non
          <br />
          proident, sunt in culpa qui officia
        </p>
        <input
          required
          type="email"
          aria-label="Email address"
          placeholder="Email Address"
          autoComplete="off"
        />
        <button>{done ? "DEMO ONLY" : "SUBSCRIBE"}</button>
      </form>
      <small>© VIGGIFY TEAM</small>
    </footer>
  );
}

function Home() {
  return (
    <div className={styles.home}>
      <div>TagLine</div>
      {["Coaches", "Games"].map((name, i) => (
        <section key={name}>
          <h2>Title {name}</h2>
          <div>
            {Array.from({ length: i ? 3 : 5 }, (_, n) => (
              <a key={n} href={i ? "#workshops" : "#profile"}>
                <b>LOREM IPSUM</b>Lorem ipsum dolor sit amet.
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Explore({ workshops }: { workshops: boolean }) {
  const [term, setTerm] = useState("");
  const [category, setCategory] = useState("");

  return (
    <div className={workshops ? styles.workshops : styles.explore}>
      {workshops ? (
        <h2>Workshops</h2>
      ) : (
        <div className={styles.search}>
          <h2>Explore By Coaching</h2>
          {["Game Coach", "Stream Coach"].map((name) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => setCategory(category === name ? "" : name)}
            >
              {name}
            </button>
          ))}
          <label>
            <MagnifyingGlass size={24} />
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search"
              aria-label="Search coaches"
            />
          </label>
        </div>
      )}
      <div className={styles.grid}>
        {Array.from({ length: workshops ? 6 : 12 }, (_, i) => {
          const type = i % 2 ? "Stream Coach" : "Game Coach";
          if (
            (category && type !== category) ||
            !("name description " + type)
              .toLowerCase()
              .includes(term.trim().toLowerCase())
          )
            return null;
          const card = (
            <a className={styles.card} key={i} href="#profile">
              <span />
              <b>Name</b>Description
            </a>
          );
          return workshops ? (
            <article key={i}>
              {card}
              <div>
                <b>Course -</b>Description -
              </div>
              <a href="#course">Book</a>
            </article>
          ) : (
            card
          );
        })}
      </div>
      {!workshops && <a href="#workshops">See More</a>}
    </div>
  );
}

type Region = [
  label: string,
  to: string,
  x: number,
  y: number,
  w: number,
  h: number,
];
const coachBar: Region[] = [
  ["Game Coach", "explore", 312, 106, 190, 58],
  ["Stream Coach", "explore", 524, 106, 190, 58],
];
const links: Record<string, Region[]> = {
  course: [
    ...coachBar,
    ["Book Now", "book", 78, 1516, 651, 50],
    ["Coach", "profile", 80, 1230, 300, 245],
  ],
  profile: [
    ...coachBar,
    ["Game Coach booking", "book", 170, 868, 116, 60],
    ["Stream Coach booking", "book", 288, 868, 118, 60],
    ["Availability", "book", 758, 770, 292, 192],
    ["Recent Blogs", "blog", 1068, 560, 308, 394],
  ],
  coach: [
    ...coachBar,
    ["Booked sessions", "book", 1054, 558, 304, 184],
    ["Availability", "book", 736, 556, 301, 186],
  ],
  user: [
    ...coachBar,
    ["Upcoming workshops", "workshops", 445, 780, 613, 183],
    ["Gaming news", "blog", 1070, 558, 282, 403],
    ["Booked sessions", "book", 446, 555, 310, 202],
  ],
  blog: [["Featured course", "course", 380, 215, 700, 400]],
  book: [["Confirm & Book", "user", 650, 1385, 140, 53]],
};

function Enrollment({ contact }: { contact: boolean }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className={contact ? styles.contact : styles.enroll}
      onSubmit={(e) => {
        e.preventDefault();
        if (contact) setSent(true);
        else location.hash = "verify";
      }}
      autoComplete="off"
    >
      <h1>{contact ? "Help & Contact" : "Enroll As Talent"}</h1>
      <label>
        FULL NAME
        <input placeholder="John Doe" />
      </label>
      {!contact && (
        <label>
          GAMES
          <input placeholder="Call Of Duty , COC" />
        </label>
      )}
      <label>
        Email
        <input placeholder="alex@example.com" type="email" />
      </label>
      <div>
        <label>
          PHONE
          <input placeholder="+91 999 999 999" />
        </label>
        {contact ? (
          <Country />
        ) : (
          <label>
            AGE
            <input placeholder="21+" />
          </label>
        )}
      </div>
      {!contact && (
        <div>
          <label>
            TALENT
            <select>
              <option>Game Coach</option>
              <option>Stream Coach</option>
            </select>
          </label>
          <Country />
        </div>
      )}
      <label>
        {contact ? "Talk to Us" : "ACHIEVEMENTS"}
        <textarea placeholder="1 st in Global Pubg Tournament" />
      </label>
      <button>{sent ? "Demo only · Not sent" : "Submit"}</button>
    </form>
  );
}

function Country() {
  return (
    <label>
      COUNTRY
      <select>
        <option>United States</option>
        <option>India</option>
        <option>United Kingdom</option>
      </select>
    </label>
  );
}

function FAQ() {
  return (
    <div className={styles.faq}>
      <h1>FAQ Page</h1>
      {[1, 2, 3].map((n) => (
        <article key={n}>
          <div>
            <h2>Question</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut ero labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco poriti
              laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
              dolor in reprehenderit in uienply voluptate velit esse cillum
              dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
              norin
            </p>
          </div>
          <div />
        </article>
      ))}
    </div>
  );
}

function Booking() {
  const [method, setMethod] = useState(-1);
  const [slot, setSlot] = useState(-1);
  return (
    <>
      {["Card", "PayPal", "Amazon"].map((label, i) => (
        <button
          key={label}
          aria-label={label}
          aria-pressed={method === i}
          className={styles.region}
          style={{ left: 290 + i * 300, top: 780, width: 260, height: 120 }}
          onClick={() => setMethod(i)}
        />
      ))}
      {Array.from({ length: 29 }, (_, n) => {
        const i = n + 1;
        return (
          <button
            key={i}
            className={styles.region}
            aria-label={"Time slot " + i}
            aria-pressed={slot === i}
            style={{
              left: 220 + (i % 7) * 58,
              top: 346 + Math.floor(i / 7) * 47,
              width: 51,
              height: 36,
            }}
            onClick={() => setSlot(i)}
          />
        );
      })}
    </>
  );
}

export function Marketplace({
  slug,
  height,
  wire,
  title,
}: {
  slug: string;
  height: number;
  wire: boolean;
  title: string;
}) {
  if (wire)
    return (
      <div
        role="img"
        aria-label={title}
        className={styles.wire}
        style={{ backgroundImage: "url(/viggify/" + slug + ".png)" }}
      />
    );
  const form = slug === "enroll" || slug === "contact";
  return (
    <div className={styles.site}>
      <Nav slug={slug} />
      {slug === "home" ? (
        <Home />
      ) : slug === "faq" ? (
        <FAQ />
      ) : slug === "explore" || slug === "workshops" ? (
        <Explore workshops={slug === "workshops"} />
      ) : (
        <div
          className={styles.art}
          role="group"
          aria-label={title}
          style={{
            backgroundImage: "url(/viggify/" + slug + ".png)",
            height: height - 380,
            width: form ? (slug === "contact" ? 720 : 780) : 1440,
          }}
        />
      )}
      {form && <Enrollment contact={slug === "contact"} />}
      {slug === "book" && <Booking />}
      {links[slug]?.map(([label, to, left, top, width, h]) => (
        <a
          key={label}
          href={"#" + to}
          aria-label={label}
          className={styles.region}
          style={{ left, top, width, height: h }}
        />
      ))}
      <Footer />
    </div>
  );
}
