import "./Adhd.css";

/* ADHD Resource Hub — real resources, verified Dec 2026.
   Centered on women (all races, all ages), Black adults, and LGBT+ folks:
   the people the diagnostic system keeps missing. */

const SECTIONS = [
  {
    id: "diagnosed",
    icon: "🧭",
    title: "Getting diagnosed when they keep missing you",
    intro:
      "ADHD research was built on hyperactive little boys, so everybody else got called lazy, dramatic, anxious, or \"too much.\" Women mask. Black kids get disciplined instead of evaluated. Queer folks get told it's just stress. It is not just stress, and you were never lazy — the map was drawn wrong.",
    links: [
      {
        name: "Understood.org — How to get an ADHD diagnosis as a woman",
        url: "https://www.Understood.org/en/articles/adhd-diagnosis-woman",
        note: "Who can diagnose you (psychiatrist, psychologist, PMHNP, clinical social worker, PCP), what an evaluation actually looks like, and why women's symptoms get overlooked.",
      },
      {
        name: "CHADD — Diagnosis of ADHD in Adults",
        url: "https://chadd.org/for-adults/diagnosis-of-adhd-in-adults/",
        note: "The largest ADHD nonprofit's plain-language walkthrough: no single test, symptoms before age 12, impairment in 2+ settings. Bring this to an appointment.",
      },
      {
        name: "The Love Your Mind Project — ADHD in Black Women: You're Not Lazy",
        url: "https://theloveyourmindproject.com/adhd-in-black-women/",
        note: "Written for Black women specifically: how ADHD shows up, why it's missed, and where to find community that looks like you.",
      },
      {
        name: "Society for ADHD — Resource Library",
        url: "https://www.societyforadhd.org/resource-library",
        note: "Fact sheets on ADHD in BIPOC communities, Black & Brown girls, women, and culturally conscious care — good ammo if a provider dismisses you.",
      },
    ],
  },
  {
    id: "specialist",
    icon: "🔎",
    title: "Find a specialist who actually gets it",
    intro:
      "Filter hard. You want: adult ADHD listed as a specialty (not just \"also sees\"), neurodiversity-affirming language, and identity competence you don't have to teach on your own dime. Most offer a free 15-minute consult — use it like an interview. You're hiring them.",
    links: [
      {
        name: "Inclusive Therapists",
        url: "https://www.inclusivetherapists.com/health-net",
        note: "Directory built for BIPOC, LGBTQ+, neurodivergent, and disabled communities. Filter by ADHD + your identities + sliding scale.",
      },
      {
        name: "Therapy for Black Girls",
        url: "https://therapyforblackgirls.com",
        note: "Gold-standard directory of culturally competent therapists for Black women and girls, founded by Dr. Joy Harden Bradford. Search your city, filter for ADHD.",
      },
      {
        name: "Sista Afya Community Mental Wellness",
        url: "https://www.sistaafya.com",
        note: "Low-cost, sliding-scale therapy, support groups, and workshops centering Black women's mental wellness.",
      },
      {
        name: "NAMI — How to find an LGBTQI-affirming provider",
        url: "https://helplinefaqs.nami.org/article/304-how-can-i-find-an-lgbtqi-affirming-mental-health-provider",
        note: "Pointers to the National Queer & Trans Therapists of Color Network, LGBTQ+ Healthcare Directory, and Psychology Today's LGBTQ+ filter.",
      },
      {
        name: "Psychology Today — Black and African American Therapists",
        url: "https://www.psychologytoday.com/us/therapists/african-american",
        note: "The big mainstream directory, pre-filtered. Stack filters: ADHD + sliding scale + your insurance + telehealth. Read profiles for affirming language, not just checkboxes.",
      },
    ],
  },
  {
    id: "lowcost",
    icon: "💜",
    title: "Low-cost paths (because evaluations are rude expensive)",
    intro:
      "Private testing can run $900–$3,500+. You do not need the fancy battery to get answers — a careful clinical interview with an ADHD specialist is often enough. Cheaper doors:",
    bullets: [
      "University psychology training clinics: supervised grad students, sliding scale, sometimes $50–$600. Search \"[university near you] psychology clinic ADHD assessment.\"",
      "Federally Qualified Health Centers (FQHCs): income-based sliding fees, often $20–$100 a visit, with behavioral health on site. Search HRSA's health center locator.",
      "Your primary care doctor: can diagnose and prescribe, usually the cheapest visit. Bring a symptom list with childhood examples — make it easy to say yes.",
      "Open Path Collective: therapy sessions $40–$70 for people without good insurance (therapy, not testing — but support while you wait).",
      "The Loveland Foundation: therapy financial assistance for Black women and girls.",
      "Telehealth ADHD platforms: faster and sometimes cheaper up front, but read the fine print — membership fees, whether they serve your state, and controlled-substance prescribing rules vary by state and change. A diagnosis that no local pharmacy/doctor will honor is an expensive PDF.",
    ],
    links: [
      {
        name: "The Loveland Foundation",
        url: "https://thelovelandfoundation.org",
        note: "Financial assistance for therapy for Black women and girls.",
      },
      {
        name: "ADHD diagnosis cost without insurance (2026 guide)",
        url: "https://adhdcosts.com/insights/adhd-diagnosis-cost-without-insurance-2026-guide",
        note: "Real posted prices, sliding-scale routes, and what each evaluation type actually buys you.",
      },
    ],
  },
  {
    id: "columbus",
    icon: "📍",
    title: "Columbus, Ohio — local doors",
    intro: "Home turf first. Verify prices and availability before you go — listings change.",
    links: [
      {
        name: "Focused Mind ADHD Counseling (Columbus)",
        url: "https://focusedmindadhdcounseling.com/faqs/",
        note: "Adult ADHD testing + counseling specialists. Listed $900 full evaluation, sliding-scale spots reserved, virtual in Ohio/IL/FL.",
      },
      {
        name: "Steffi Homan, LPCC-S (Columbus, telehealth)",
        url: "https://www.psychologytoday.com/us/therapists/steffi-homan-columbus-oh/1188912",
        note: "Adult ADHD/autism testing on a sliding scale, reduced-fee spots, and a group for late-diagnosed ADHD women & nonbinary folks.",
      },
    ],
  },
  {
    id: "community",
    icon: "🤝",
    title: "Community — people who get it",
    intro:
      "Diagnosis is a door; community is the house. Peer groups where you don't have to explain why the laundry chair exists.",
    links: [
      {
        name: "ADDA — Virtual Peer Support Groups",
        url: "https://add.org/adda-virtual-programs",
        note: "Adult ADHD peer groups including African American/Black Diaspora + ADHD, Radical ADHD Women, Women 50+, and queer groups. Membership-based, with discounted memberships.",
      },
      {
        name: "ADDA — Queer Women and Non-Binary People with ADHD",
        url: "https://add.org/queer-women-non-binary-adhders/",
        note: "Weekly affirming peer group at the intersection of ADHD, gender, and sexuality.",
      },
      {
        name: "Black Girl, Lost Keys",
        url: "https://blackgirllostkeys.com/adhd/ultimate-adhd-guide/",
        note: "René Brooks' blog, podcast, coaching, and the Unicorn Squad — Black people of marginalized genders with ADHD. Start with her Ultimate ADHD Guide.",
      },
      {
        name: "ADHD Babes",
        url: "https://londonwaitingroom.nhs.uk/adhd-babes",
        note: "Support group for Black women and Black non-binary people with ADHD (UK-based, online reach, podcast).",
      },
      {
        name: "CHADD — Virtual Support Groups for Adults",
        url: "https://chadd.org/attention-article/virtual-support-groups-for-adults-with-adhd/",
        note: "Local chapters plus virtual groups; CHADD's info line: (800) 233-4050, Mon–Fri 1–5pm ET.",
      },
      {
        name: "CHADD — Chapter Locator (find local, in-person + virtual)",
        url: "https://chadd.org/chapter-locator/",
        note: "Nationwide chapters with in-person and virtual peer support. No chapter near you? Most meet virtually, so you can join from anywhere.",
      },
      {
        name: "r/adhdwomen (Reddit)",
        url: "https://www.reddit.com/r/adhdwomen/",
        note: "300K+ women and non-binary folks: late diagnosis, masking, hormones, the exhaustion of performing normal. Lurk first, cry a little, feel seen.",
      },
      {
        name: "r/ADHD (Reddit)",
        url: "https://www.reddit.com/r/ADHD/",
        note: "One of the largest ADHD communities online — moderated, warm, everything from medication questions to wins.",
      },
      {
        name: "r/AuDHDWomen (Reddit)",
        url: "https://www.reddit.com/r/AuDHDWomen/",
        note: "For the ADHD + autism combo brains. Yes, both. No, you're not making it up.",
      },
    ],
  },
  {
    id: "alladat",
    icon: "🌐",
    title: "Websites, podcasts & info hubs — alladat",
    intro:
      "For the 2am research spiral, but make it useful. Podcasts for the drive, hubs for the deep dive, body doubling for the dishes.",
    links: [
      {
        name: "Focusmate — body doubling",
        url: "https://www.focushack.io/guides/body-doubling-apps-adhd/",
        note: "Book a video session, say your task out loud, work alongside a human. Free tier: 3 sessions/week. Magic for task initiation; also try a friend on FaceTime, free forever.",
      },
      {
        name: "Women & ADHD podcast (Katy Weber)",
        url: "https://redcircle.com/shows/women-and-adhd?utm_source=feedspot",
        note: "Weekly interviews with women diagnosed in adulthood — funny, real, transcripts available.",
      },
      {
        name: "ADHD for Smart Ass Women (Tracy Otsuka)",
        url: "https://adhdforsmartwomen.com/podcast",
        note: "For brilliant women whose brains won't sit still. Strengths-first, hormones included.",
      },
      {
        name: "ADHD reWired (Eric Tivers, LCSW)",
        url: "https://www.adhdrewired.com/podcast/",
        note: "Therapist with ADHD: stories, strategies, 500+ episodes. Good intentions, wandering attention, welcome here.",
      },
      {
        name: "Translating ADHD podcast",
        url: "https://www.verywellmind.com/best-adhd-podcasts-5225689",
        note: "Coaches with ADHD translating your brain to the neurotypicals in your life. (Link goes to a roundup of top ADHD podcasts — more where that came from.)",
      },
      {
        name: "ADDitude events calendar",
        url: "https://directory.additudemag.com/events?page=2",
        note: "Support groups and ADHD events by date — local chapters, virtual groups, women's groups.",
      },
    ],
  },
  {
    id: "daily",
    icon: "🛠️",
    title: "Daily-life tools (the brain toolbox)",
    intro:
      "Strategies built for ADHD brains, not against them. Shame is not a productivity system.",
    links: [
      {
        name: "How to ADHD (Jessica McCabe, YouTube)",
        url: "https://www.youtube.com/c/howtoadhd",
        note: "Short, funny, research-backed videos: time blindness, task initiation, rejection sensitivity, ADHD in women. Start anywhere; hyperfocus responsibly.",
      },
      {
        name: "ADDitude Magazine",
        url: "https://www.additudemag.com/author/jessica-mccabe/",
        note: "Articles, expert webinars, and symptom guides — strong on women, hormones/menopause, and late diagnosis.",
      },
      {
        name: "NAMI — ADHD support groups & treatment resources",
        url: "https://helplinefaqs.nami.org/article/41-are-there-support-groups-or-treatment-resources-for-adults-with-add-adhd",
        note: "National orgs, helplines, and where to start if you're overwhelmed by options. One step at a time counts.",
      },
    ],
  },
];

const CRISIS = [
  { name: "988 Suicide & Crisis Lifeline", detail: "Call or text 988 — free, confidential, 24/7 (US)." },
  { name: "Crisis Text Line", detail: "Text HOME to 741741 (HOLA for Spanish) — 24/7." },
  { name: "The Trevor Project", detail: "LGBTQ+ young people: call 1-866-488-7386 or text START to 678-678 — 24/7." },
  { name: "Trans Lifeline", detail: "Peer support by trans people: 877-565-8860 (US). You don't have to be in crisis to call." },
  { name: "LGBT National Hotline", detail: "888-843-4564 — peer support and local referrals." },
];

export default function Adhd() {
  return (
    <div className="adhd-page">
      <header className="adhd-hero">
        <p className="adhd-kicker">C:\Mikaverse\ADHDHub.exe</p>
        <h1 className="adhd-title">ADHD RESOURCE HUB</h1>
        <p className="adhd-lede">
          You were never lazy. 💜 This hub is for the women of every race and
          age, the Black folks, the LGBT+ folks — everybody the system keeps
          misdiagnosing, dismissing, or diagnosing twenty years late. Real
          specialists, real community, real low-cost doors. Bring your whole
          brain; we have snacks for it.
        </p>
      </header>

      {SECTIONS.map((s) => (
        <section key={s.id} className="adhd-section" aria-labelledby={`adhd-${s.id}`}>
          <h2 id={`adhd-${s.id}`} className="adhd-h2">
            <span aria-hidden="true">{s.icon}</span> {s.title}
          </h2>
          <p className="adhd-intro">{s.intro}</p>
          {s.bullets && (
            <ul className="adhd-bullets">
              {s.bullets.map((b) => (
                <li key={b.slice(0, 32)}>{b}</li>
              ))}
            </ul>
          )}
          <div className="adhd-cards">
            {s.links.map((l) => (
              <a
                key={l.url}
                className="adhd-card"
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="adhd-card-name">{l.name} ↗</span>
                <span className="adhd-card-note">{l.note}</span>
              </a>
            ))}
          </div>
        </section>
      ))}

      <section className="adhd-section adhd-crisis" aria-labelledby="adhd-crisis">
        <h2 id="adhd-crisis" className="adhd-h2">🆘 If tonight is a lot</h2>
        <p className="adhd-intro">
          You deserve support from a human, right now, for free. No diagnosis
          required, no explaining yourself first.
        </p>
        <ul className="adhd-crisis-list">
          {CRISIS.map((c) => (
            <li key={c.name}>
              <strong>{c.name}:</strong> {c.detail}
            </li>
          ))}
        </ul>
      </section>

      <footer className="adhd-footer">
        <p>
          This hub is peer-collected resources, not medical advice, and
          Mikaverse isn't affiliated with the organizations listed. Prices,
          groups, and availability change — check before you go. If a provider
          dismisses you, that's data about them, not about you. Get a second
          opinion. You are worth diagnosing right. ☾
        </p>
      </footer>
    </div>
  );
}
