/*
 * Selected Work content, from the "v3 copy 6 final" design board.
 * Each category is one folder. Each item is one case study in the window.
 *
 * `draftQuote` is the board's sample client quote. It is NOT rendered: put a
 * real, approved quote in `quote` (and the person in `quoteBy`) to show the
 * "Client voice" block for that project.
 *
 * `mock` drives the small browser illustration. `beforeAfter: true` shows a
 * before/after pair instead of a single frame.
 */
const ALL_WORK = [
  {
    title: "E-commerce",
    sub: "Online stores",
    welcome: ["Welcome. This is how I've ", "helped online stores grow."],
    items: [
      {
        title: "Ramraj Cotton",
        status: "Live",
        url: "https://ramrajcotton.in",
        urlLabel: "ramrajcotton.in",
        problem: "People can't find what they came for",
        hasResult: true,
        tag: "",
        standfirst:
          "Ramraj came in asking for a UI refresh. Before touching the visuals, I looked at where shoppers were getting lost, and the answer wasn't the look of the store.",
        facts: [
          { k: "Problem", v: "Shoppers couldn't find products" },
          { k: "Decision", v: "Search first, not a redesign" },
          { k: "Result", v: "Bounce rate down 8.5%" },
        ],
        sections: [
          { h: "The ask", p: "Ramraj wanted the online store to look and feel better. A full redesign is the obvious answer to that request, and the most expensive one." },
          { h: "What was really wrong", p: "People arriving with something in mind could not get to it quickly. The store had the products; finding them was the problem. A new coat of paint would not have changed that." },
          { h: "The decision", p: "Make search the first way into the store instead of redesigning every page. A smaller change, faster to ship, and aimed straight at the thing stopping people from buying." },
          { h: "What changed", p: "Search moved to the front of the shopping journey, so a visitor who knows what they want reaches it in fewer steps. Collections like Prima Club became easier to reach from the first screen." },
        ],
        outcomeBig: "8.5% lower bounce rate",
        outcomeNote: "Fewer visitors left without exploring, and sales of the Prima Club collection went up after the change.",
        detail: "Most visitors who left had arrived looking for something specific and never found the way to it. That pointed at search, not styling.",
        caption: "Before and after of the store's first screen: menus first, then search first.",
        beforeAfter: true,
        mock: { url: "ramrajcotton.in", bg: "#ffffff", hero: "#FFF6D6", ink: "#1A1A1A", accent: "#C99A00", line: "#E6E4DC", tile: "#F4EFE2" },
        draftQuote: "We came in wanting a new look. What we got was a store our customers can actually find things in.",
      },
      {
        title: "Culture of India",
        status: "Completed",
        url: "",
        problem: "Customers don't trust us enough yet",
        hasResult: false,
        tag: "Launching soon",
        standfirst:
          "Culture of India pairs editorial stories with the products they describe. Before chasing visitors, the job was to make sure everything a visitor sees can be trusted.",
        facts: [
          { k: "Problem", v: "Trust gaps before launch" },
          { k: "Decision", v: "Fix what misleads, then grow" },
          { k: "Result", v: "Ready to launch" },
        ],
        sections: [
          { h: "The ask", p: "A single place where stories about Indian craft and culture lead naturally into collections people can buy." },
          { h: "What I found", p: "A full review of the platform showed things that would quietly hurt trust at launch: stories that hadn't been verified, a form that reported success when it hadn't sent, and missing legal pages." },
          { h: "The decision", p: "Fix what could mislead a visitor first, then build for growth. I laid out a phased plan so the business always knew what was being done next and why." },
          { h: "The plan", p: "Phase 0 removed anything misleading. Later phases cover safe search, team roles and revision history, faster pages at scale, and finally live checkout and customer accounts." },
        ],
        outcomeBig: "Ready to launch",
        outcomeNote: "Stories, collections and the admin side are complete; launch follows the final commerce phase.",
        detail: "One form told visitors their message was sent when it hadn't been. Small, invisible to the team, and exactly the kind of thing that costs trust on day one.",
        caption: "A story page leading into the collection it describes.",
        mock: { url: "cultureofindia", bg: "#ffffff", hero: "#F3EEDD", ink: "#111111", accent: "#F5C200", line: "#E6E4DC", tile: "#F6F1E6" },
        draftQuote: "Seeing the plan in phases made it easy to agree on what mattered first.",
      },
    ],
  },
  {
    title: "Education",
    sub: "Consultancy",
    welcome: ["Welcome. This is how I've ", "helped consultancies move fast."],
    items: [
      {
        title: "Zentan Global",
        status: "Live",
        url: "https://zentanglobal.com",
        urlLabel: "zentanglobal.com",
        problem: "We need to be live before a deadline",
        hasResult: true,
        tag: "",
        standfirst:
          "Zentan had a Chennai student drive for study and work abroad coming up, and no site to send people to. The deadline decided the scope.",
        facts: [
          { k: "Problem", v: "No site, student drive two weeks away" },
          { k: "Decision", v: "One page, one action" },
          { k: "Result", v: "3,894 sign-ups in week one" },
        ],
        sections: [
          { h: "The ask", p: "A website in time for Zentan's 19 November student drive in Chennai, so interested students had somewhere to go." },
          { h: "The decision", p: "One page, one action. Instead of a full site, a single focused page that explains the offer and lets a student register with name, phone, email and CV." },
          { h: "Why that scope", p: "With days, not weeks, the only thing that mattered was being live and easy to act on before the drive. Everything else could follow." },
          { h: "What shipped", p: "The page was built and tested in 36 hours and went live on 7 November, twelve days before the drive." },
        ],
        outcomeBig: "3,894 sign-ups in week one",
        outcomeNote: "Students registered through the page in its first week live, ahead of the drive.",
        detail: "With the drive two weeks out, every extra page was a risk to the date. Cutting to one page and one form is what made 36 hours possible.",
        caption: "The single page: what Zentan offers, and one form to register.",
        mock: { url: "zentanglobal.com", bg: "#ffffff", hero: "#111111", ink: "#FFFFFF", accent: "#F5C200", line: "#E6E4DC", tile: "#F4F2EC" },
        draftQuote: "We needed it live before the drive, and it was. Students were registering the same week.",
      },
    ],
  },
  {
    title: "Media & Creative",
    sub: "Film & photography",
    welcome: ["Welcome. This is how I've ", "helped studios show their best work."],
    items: [
      {
        title: "PLUS 91 Cinemas",
        status: "Live",
        url: "",
        problem: "Our work goes stale because updating it is hard",
        hasResult: true,
        tag: "",
        standfirst:
          "A production house is judged by its films. The site needed to put the work first and let the studio add new projects without calling a developer.",
        facts: [
          { k: "Problem", v: "Films needed a showcase that stays current" },
          { k: "Decision", v: "Team-run, no running costs to manage" },
          { k: "Result", v: "Studio updates it themselves" },
        ],
        sections: [
          { h: "The ask", p: "Present PLUS 91's films, services and collaborations in a way that feels like the studio itself." },
          { h: "The decision", p: "Make the studio independent. The team signs in and adds new works themselves, and the setup has no paid services that need a card on file." },
          { h: "What was built", p: "A dark, cinematic site with showreels, services, digital marketing and event collaboration sections, plus a simple private area to manage works." },
          { h: "Why it matters", p: "A showcase that is easy to update stays current. One that needs a developer for every new film goes stale." },
        ],
        outcomeBig: "Updated by the studio itself",
        outcomeNote: "New films go up when the team is ready, without waiting on a developer, and the setup carries no paid services to manage.",
        detail: "A showcase only stays current if the people with new work can publish it. Giving the team their own sign-in mattered more than any visual choice.",
        caption: "The works page, where the team adds new films themselves.",
        mock: { url: "plus91 cinemas", bg: "#0E0E0E", hero: "#1C1C1C", ink: "#F5C200", accent: "#F5C200", line: "#333333", tile: "#222222" },
        draftQuote: "We add new work ourselves now. No waiting, no extra cost every month.",
      },
      {
        title: "Gentleman's Photography",
        status: "In progress",
        url: "",
        problem: "Our best work is buried among everything else",
        hasResult: false,
        tag: "In progress",
        standfirst:
          "Gentleman's Photography has told more than 800 wedding stories across South India since 2003. The redesign keeps what works and gives each kind of work its own place.",
        facts: [
          { k: "Problem", v: "Refresh without losing what works" },
          { k: "Decision", v: "Albums and editorial, each in its place" },
          { k: "Result", v: "Albums lead the site" },
        ],
        sections: [
          { h: "The ask", p: "A fresh look for the studio's site without losing its structure, content or what already worked." },
          { h: "The decision", p: "Separate the work by what a visitor is looking for. Wedding albums live in the Gallery; everything else lives in a new Editorial page." },
          { h: "What changed", p: "The Gallery is now for wedding albums only. Editorial holds the Culture, Street Stories and Everyday collections, and Films shows the studio's wedding films." },
          { h: "Why it matters", p: "A couple planning a wedding finds albums straight away, while the studio's wider craft still has a home." },
        ],
        outcomeBig: "Albums first, craft alongside",
        outcomeNote: "Couples planning a wedding reach albums straight away, while the studio's editorial and film work each have a clear home.",
        detail: "Couples and editorial clients were looking for different things in the same place. Separating them was a structure decision, not a design one.",
        caption: "The Gallery, now holding wedding albums only.",
        mock: { url: "gentlemans photography", bg: "#ffffff", hero: "#F6F1E1", ink: "#1A1A1A", accent: "#C99A00", line: "#E6E4DC", tile: "#EFE9DA" },
        draftQuote: "Couples find the albums straight away, and our other work finally has its own home.",
      },
    ],
  },
  {
    title: "Heritage",
    sub: "Community",
    welcome: ["Welcome. This is how I've ", "helped communities build a lasting record."],
    items: [
      {
        title: "Land of Kovils",
        status: "Live",
        url: "https://landofkovils.com",
        urlLabel: "landofkovils.com",
        problem: "We want people to contribute without losing accuracy",
        hasResult: true,
        tag: "",
        standfirst:
          "Land of Kovils documents the temples of Tamil Nadu. People who know a temple often know details no one else has written down, so the site needed a safe way to let them add to it.",
        facts: [
          { k: "Problem", v: "Keep a growing record accurate" },
          { k: "Decision", v: "Open to edits, reviewed first" },
          { k: "Result", v: "A record the community can grow" },
        ],
        sections: [
          { h: "The ask", p: "Build a lasting record of Tamil Nadu's temples that stays accurate as it grows." },
          { h: "The decision", p: "Let anyone suggest an edit, but nothing goes live until it is reviewed. Contributions come in through a protected form, wait in a review queue, and are published only after approval." },
          { h: "How the writing stays consistent", p: "Every temple is written in three clear voices: its architecture, its archaeology and its mythology, so readers always know which kind of fact they are reading." },
          { h: "Why it matters", p: "The record can grow with the community's knowledge without trading away the trust that makes it worth reading." },
        ],
        outcomeBig: "Open, and still trusted",
        outcomeNote: "Anyone can add what they know about a temple, and nothing goes live until it has been reviewed.",
        detail: "People who know a temple often know things no book records. The review step is what lets the site accept that knowledge without losing accuracy.",
        caption: "A temple page with its Suggest an Edit option.",
        mock: { url: "landofkovils.com", bg: "#ffffff", hero: "#FBF3D6", ink: "#3A2A00", accent: "#C99A00", line: "#E6E4DC", tile: "#F4EFE2" },
        draftQuote: "People who know these temples can finally add what they know, and it is still checked before it goes up.",
      },
    ],
  },
  /*
   * SAMPLE folder: placeholder content, not a real client. It is marked
   * "Sample" on the page. Replace the folder and its project with real work
   * (and real results) before publishing. Hidden for now: remove `hidden`
   * to show it again.
   */
  {
    hidden: true,
    title: "Healthcare",
    sub: "Clinics",
    welcome: ["Welcome. This is how I'd ", "help clinics reach patients."],
    items: [
      {
        title: "Sample Clinic",
        status: "Sample project",
        url: "",
        problem: "Patients can't book without calling",
        hasResult: false,
        tag: "Sample",
        standfirst:
          "This is a sample case study that shows how a healthcare project will appear here. A clinic whose patients can only book by phone loses the ones who look it up after hours.",
        facts: [
          { k: "Problem", v: "Booking only by phone" },
          { k: "Decision", v: "Online booking first" },
          { k: "Result", v: "Sample, to be replaced" },
        ],
        sections: [
          { h: "The ask", p: "A clinic wants a modern website that brings in more patients." },
          { h: "What's really wrong", p: "Most people look a clinic up in the evening, when the front desk is closed. If the only way to book is a phone call, many of them never come back." },
          { h: "The decision", p: "Put booking first. A visitor can see open slots and book one in a few taps, before anything else on the site is redesigned." },
          { h: "What changes", p: "Doctors, timings and services sit one tap from the booking form, and the clinic gets every booking by email and in a simple list." },
        ],
        outcomeBig: "Sample case study",
        outcomeNote: "This folder is a placeholder. The real project and its results will replace it.",
        detail: "Booking is the moment a visitor becomes a patient. Making it possible at any hour matters more than how the homepage looks.",
        caption: "Sample illustration: a clinic page with booking first.",
        mock: { url: "sample-clinic", bg: "#ffffff", hero: "#EAF4F1", ink: "#0F2E28", accent: "#F5C200", line: "#E6E4DC", tile: "#EEF5F3" },
      },
    ],
  },
];

// Folders with `hidden: true` stay in the file but aren't shown or linked to.
export const WORK = ALL_WORK.filter((w) => !w.hidden);
