/* Edit the empty values below when the event details and photographs are ready. */
const INVITATION = {
  names: ["ISANKA", "SACHINI"],
  date: "2027-04-22",
  ceremonyTime: "",
  receptionTime: "",
  venue: "Asliya Golden Cassandra",
  address: "Dambokka, Kurunegala",
  mapsUrl: "https://maps.app.goo.gl/noM47uV5wVPBFJBY9",
  couplePhoto: "",
  galleryPhotos: [],
  // Phone numbers for the call buttons, e.g. "+94771234567".
  bridePhone: "+94717908189",
  groomPhone: "+94779962051",
  // Google Form: the ".../formResponse" URL and the entry code of each question.
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdwzArWvoauNAnRwjsKjNUyWWJRsGNVzqT0iIwjJQrxQxFQ_A/formResponse",
  googleFormFields: { guestName: "entry.1532983680", attendance: "entry.302793095", guestCount: "entry.173807006", additionalNames: "entry.1787111711", message: "entry.168804735" },
};

const h = React.createElement;

function BotanicalSprig({ className = "" }) {
  return h(
    "svg",
    {
      className: `botanical-sprig ${className}`,
      viewBox: "0 0 150 280",
      fill: "none",
      "aria-hidden": "true",
    },
    h("path", { d: "M20 264C54 211 47 159 84 106c19-27 30-58 35-91", className: "sprig-stem" }),
    h("path", { d: "M48 211c-25-1-35-15-37-35 22 1 36 11 37 35Z", className: "sprig-leaf" }),
    h("path", { d: "M58 185c-3-24 8-38 28-45 3 21-7 37-28 45Z", className: "sprig-leaf" }),
    h("path", { d: "M75 143c-23-5-32-20-30-41 21 5 33 19 30 41Z", className: "sprig-leaf" }),
    h("path", { d: "M87 116c1-23 14-36 35-39-1 22-13 36-35 39Z", className: "sprig-leaf" }),
    h("path", { d: "M105 73c-19-9-24-26-17-45 18 10 25 25 17 45Z", className: "sprig-leaf" }),
    h("path", { d: "M30 243c-18-11-21-26-12-43 17 11 22 26 12 43Z", className: "sprig-leaf" }),
    h("path", { d: "M34 228c18-14 34-12 48 3-17 14-34 13-48-3Z", className: "sprig-leaf" }),
    h("circle", { cx: "118", cy: "15", r: "3", className: "sprig-dot" }),
    h("circle", { cx: "88", cy: "102", r: "2.5", className: "sprig-dot" })
  );
}

function Icon({ name, size = 19 }) {
  const paths = {
    home: h(React.Fragment, null, h("path", { d: "m3 10 9-7 9 7" }), h("path", { d: "M5 9v11h14V9M9 20v-6h6v6" })),
    story: h(React.Fragment, null, h("path", { d: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" }), h("path", { d: "M7 12h2l1-2 2 4 1-2h2" })),
    gallery: h(React.Fragment, null, h("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }), h("circle", { cx: "8.5", cy: "9", r: "1.5" }), h("path", { d: "m21 15-5-5L5 20" })),
    location: h(React.Fragment, null, h("path", { d: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" }), h("circle", { cx: "12", cy: "10", r: "2.5" })),
    rsvp: h(React.Fragment, null, h("path", { d: "M4 5h16v14H4z" }), h("path", { d: "m4 7 8 6 8-6M8 16h4" })),
    calendar: h(React.Fragment, null, h("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }), h("path", { d: "M16 3v4M8 3v4M3 10h18" })),
    clock: h(React.Fragment, null, h("circle", { cx: "12", cy: "12", r: "9" }), h("path", { d: "M12 7v5l3 2" })),
    pin: h(React.Fragment, null, h("path", { d: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" }), h("circle", { cx: "12", cy: "10", r: "2.5" })),
    arrow: h(React.Fragment, null, h("path", { d: "M5 12h14M13 6l6 6-6 6" })),
    close: h(React.Fragment, null, h("path", { d: "m6 6 12 12M18 6 6 18" })),
    leaf: h(React.Fragment, null, h("path", { d: "M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-7 10-16Z" }), h("path", { d: "M4 21c3-6 7-9 12-12" })),
  };
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.45",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    },
    paths[name]
  );
}

function displayDate(value) {
  if (!value) return "DATE TO BE ANNOUNCED";
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" }).toUpperCase();
}

function displayWeekday(value) {
  if (!value) return "";
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toLocaleDateString("en", { weekday: "long" }).toUpperCase();
}

function PhotoPlaceholder({ large = false }) {
  return h(
    "div",
    { className: `photo-placeholder${large ? " photo-placeholder-large" : ""}` },
    h(BotanicalSprig, { className: "placeholder-sprig placeholder-sprig-left" }),
    h("div", { className: "placeholder-monogram", "aria-hidden": "true" }, "I", h("span", null, "&"), "S"),
    h("span", { className: "placeholder-caption" }, "A PHOTOGRAPH OF THE COUPLE"),
    h(BotanicalSprig, { className: "placeholder-sprig placeholder-sprig-right" })
  );
}

const ENVELOPE_SVG = `<svg id="env" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 740" aria-label="Wedding invitation envelope">
<defs>
<linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbf8f1"/><stop offset="1" stop-color="#ebe4d6"/></linearGradient>
<linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#f4efe4"/><stop offset="1" stop-color="#e9e2d3"/></linearGradient>
<radialGradient id="w" cx=".35" cy=".3" r=".8"><stop stop-color="#fffefa"/><stop offset=".65" stop-color="#faf5e9"/><stop offset="1" stop-color="#e9dfca"/></radialGradient>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .4 0 0 0 0 .3 0 0 0 .13 0"/></filter>
<filter id="emb" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="-1.2" dy="-1.2" stdDeviation=".6" flood-color="#fff"/><feDropShadow dx="1.8" dy="2.2" stdDeviation="1.4" flood-color="#8d7b60" flood-opacity=".55"/></filter>
<filter id="lift" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="6" flood-color="#6f5c42" flood-opacity=".28"/></filter>
<filter id="wax" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="s"/><feSpecularLighting in="s" surfaceScale="5" specularConstant=".7" specularExponent="18" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="40"/></feSpecularLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="h"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="h"/></feMerge><feDropShadow dx="3" dy="6" stdDeviation="4" flood-color="#5e4b33" flood-opacity=".45"/></filter>
<path id="leaf" d="M0 0C6-5 7-13 9-16C9-13 13-15 15-18C15-13 21-14 23-14C20-9 24-6 25-4C19-4 19 1 16 2C10 4 4 3 0 0Z"/>
<g id="petals"></g>
</defs>


<g class="flap" id="left" filter="url(#lift)"><path d="M0 0L188 370L0 740Z" fill="url(#b)"/><g class="deco" transform="translate(8 365)"></g></g>
<g class="flap" id="right" filter="url(#lift)"><path d="M360 0L172 370L360 740Z" fill="url(#b)"/><g class="deco" transform="translate(352 365) scale(-1 1)"></g></g>
<g class="flap" id="bottom" filter="url(#lift)"><path d="M0 740L0 660L164 390Q180 374 196 390L360 660L360 740Z" fill="url(#a)"/><g id="scroll" fill="none" stroke="#eee7da" stroke-width="3.5" stroke-linecap="round" filter="url(#emb)"></g></g>
<g class="flap" id="top" filter="url(#lift)"><path d="M0 0H360V100L196 362Q180 380 164 362L0 100Z" fill="url(#a)"/></g>
<rect width="360" height="740" filter="url(#paper)" pointer-events="none" id="grain" style="mix-blend-mode:multiply"/>

<g id="front">
<g>
<text x="180" y="68" font-size="12" letter-spacing="3">YOU ARE INVITED</text>
<text x="180" y="86" font-size="12" letter-spacing="3">TO THE WEDDING OF</text>
<text x="180" y="132" font-size="34" letter-spacing="3">ISANKA</text>
<text x="180" y="154" font-size="20">&amp;</text>
<text x="180" y="188" font-size="34" letter-spacing="3">SACHINI</text>
<text x="180" y="220" font-size="15" letter-spacing="3">__DATE__</text>
</g>
<g id="btn" tabindex="0" role="button" aria-label="Open invitation">
<rect x="80" y="622" width="200" height="42" rx="21" fill="#75644f" filter="url(#lift)"/>
<text id="label" x="180" y="648" font-size="15" letter-spacing="2" style="fill:#fffaf0">OPEN INVITATION</text>
</g>
<text x="180" y="694" font-size="11" letter-spacing="2">TAP THE SEAL TO OPEN</text>
</g>

<g id="seal" style="cursor:pointer">
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fbe7bd"/><stop offset=".45" stop-color="#d4a762"/><stop offset=".65" stop-color="#f3d49b"/><stop offset="1" stop-color="#a87a3c"/></linearGradient>
<linearGradient id="gold2" gradientUnits="userSpaceOnUse" x1="125" y1="300" x2="235" y2="430"><stop stop-color="#f6f0e2"/><stop offset=".35" stop-color="#e4dac6"/><stop offset=".55" stop-color="#fbf7ec"/><stop offset="1" stop-color="#d9ceb8"/></linearGradient>
<filter id="metal" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="1" result="s"/><feSpecularLighting in="s" surfaceScale="3" specularConstant="1.3" specularExponent="22" lighting-color="#ffffff" result="l"><feDistantLight azimuth="225" elevation="35"/></feSpecularLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="h"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="h"/></feMerge><feDropShadow dx="1.2" dy="1.6" stdDeviation=".8" flood-color="#7d6c50" flood-opacity=".65"/></filter>
<path filter="url(#wax)" stroke="url(#gold2)" stroke-width="3.5" fill="url(#w)" d="M180 293C204 292 220 302 233 312C247 327 254 344 251 365C253 389 241 406 227 420C210 431 196 438 175 436C153 437 138 426 125 412C112 397 107 383 109 362C108 340 119 322 134 309C148 299 160 293 180 293Z"/>
<circle cx="180" cy="365" r="59" fill="#fbf7ec" stroke="url(#gold2)" stroke-width="3" filter="url(#metal)"/>
<g fill="none" stroke="url(#gold2)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" filter="url(#metal)">
<path d="M178 339C190 314 226 322 222 350C220 372 198 385 186 402M178 339C166 316 132 322 136 350C138 373 160 380 165 394C168 406 152 410 145 405"/>
<path d="M145 405C132 397 133 385 140 385Q145 385 145 391Q148 384 154 388C159 394 150 401 145 405"/>
<path d="M181 396L226 378L210 412L201 399ZM201 399L226 378L193 397L195 408L201 399"/>
<path d="M180 331C170 325 171 317 176 318Q180 319 180 323Q182 317 187 319C191 325 184 329 180 331M192 318q-5-4-1-6q2 0 2 2q2-4 5-1q0 3-6 5"/>
</g>
<text x="180" y="374" font-size="32" font-weight="600" style="fill:url(#gold2)" filter="url(#metal)">I&amp;S</text>
</g>
</svg>`;

function drawEnvelope(root) {

const NS="http://www.w3.org/2000/svg",$=s=>root.querySelector(s);
function add(p,tag,a){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
const leaf=(p,x,y,r,s)=>add(p,"use",{href:"#leaf",transform:`translate(${x} ${y}) rotate(${r}) scale(${s})`});
function flower(p,x,y,s){const g=add(p,"g",{transform:`translate(${x} ${y}) scale(${s})`});
 for(let i=0;i<6;i++)add(g,"path",{d:"M0 0C-9-6-11-18-3-19Q0-16 3-19C11-18 9-6 0 0Z",transform:`rotate(${i*60})`});
 add(g,"circle",{r:4})}
// embossed botanical sprays on the side flaps
root.querySelectorAll(".deco").forEach(d=>{
 const g=add(d,"g",{fill:"#f1ebdf",stroke:"#ddd2bf","stroke-width":.5,filter:"url(#emb)"});
 [[-1,1],[1,.85]].forEach(([dir,s])=>{
  add(g,"path",{d:`M0 0Q48 ${dir*60} 28 ${dir*170}`,fill:"none",stroke:"#e6ddcc","stroke-width":2.5});
  for(let i=1;i<8;i++){const t=i/8,x=96*t*(1-t)+28*t*t,y=dir*(120*t*(1-t)+170*t*t),z=s*(1.45-t*.6);
   leaf(g,x,y,dir*(20+i*4),z);leaf(g,x,y,dir*(105+i*5),z*.85)}
  flower(g,38,dir*68,s);flower(g,24,dir*178,s*.65);
 });
 flower(g,30,0,1.35);
});
// scrollwork under the seal
const sc=$("#scroll");
["","translate(360 0) scale(-1 1)"].forEach(t=>add(sc,"path",{transform:t,d:"M180 548C150 540 138 505 160 498C178 494 180 520 165 518M180 548C158 556 128 548 124 530C122 518 138 516 138 528M180 548C166 520 184 500 180 470C176 455 162 462 169 471"}));
}

function Opening({ onOpen }) {
  const ref = React.useRef(null);
  const started = React.useRef(false);
  const [opening, setOpening] = React.useState(false);
  const date = INVITATION.date.slice(0, 10).split("-").reverse().join(" . ");
  const markup = React.useMemo(() => ({ __html: ENVELOPE_SVG.replace(/__DATE__/g, date) }), [date]);
  React.useEffect(() => { drawEnvelope(ref.current); }, []);
  function open() {
    if (started.current) return;
    started.current = true;
    setOpening(true);
    ref.current.querySelector("#env").classList.add("open");
    ref.current.querySelector("#grain").style.display = "none";
    window.setTimeout(onOpen, 1600);
  }
  return h("section", {
    ref,
    className: `opening envelope-opening${opening ? " is-opening" : ""}`,
    "aria-label": "Invitation cover",
    onClick: (event) => { if (event.target.closest("#btn, #seal")) open(); },
    onKeyDown: (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target.closest("#btn")) { event.preventDefault(); open(); }
    },
    dangerouslySetInnerHTML: markup,
  });
}

function Countdown() {
  const [remaining, setRemaining] = React.useState(null);
  React.useEffect(() => {
    if (!INVITATION.date) return undefined;
    const update = () => {
      const target = new Date(/^\d{4}-\d{2}-\d{2}$/.test(INVITATION.date) ? `${INVITATION.date}T00:00:00` : INVITATION.date).getTime();
      const difference = target - Date.now();
      if (Number.isNaN(difference)) return;
      const seconds = Math.max(0, Math.floor(difference / 1000));
      setRemaining({
        days: Math.floor(seconds / 86400),
        hours: Math.floor((seconds % 86400) / 3600),
        minutes: Math.floor((seconds % 3600) / 60),
        seconds: seconds % 60,
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const items = [
    ["days", "DAYS"],
    ["hours", "HOURS"],
    ["minutes", "MINUTES"],
    ["seconds", "SECONDS"],
  ];
  return h("div", { className: "countdown-wrap" },
    h("div", { className: "countdown" }, items.map(([key, label]) =>
      h("div", { className: "countdown-item", key },
        h("span", { className: "countdown-value" }, remaining ? String(remaining[key]).padStart(2, "0") : "--"),
        h("span", { className: "countdown-label" }, label)
      )
    )),
    !INVITATION.date && h("p", { className: "subtle-note countdown-note" }, "The countdown will begin when the celebration date is announced.")
  );
}

function Details() {
  const detailItems = [
    { icon: "calendar", label: "THE DATE", value: displayDate(INVITATION.date), note: displayWeekday(INVITATION.date) },
    { icon: "clock", label: "CEREMONY", value: INVITATION.ceremonyTime || "TIME TO BE ANNOUNCED" },
    { icon: "clock", label: "RECEPTION", value: INVITATION.receptionTime || "TIME TO BE ANNOUNCED" },
    { icon: "pin", label: "VENUE", value: INVITATION.venue || "VENUE TO BE ANNOUNCED", note: INVITATION.address || "The full address will be shared here." },
  ];
  return h("section", { className: "details-section section-shell", id: "location" },
    h("div", { className: "section-heading" },
      h("span", { className: "eyebrow" }, "THE IMPORTANT DETAILS"),
      h("h2", null, "A day to remember"),
      h("span", { className: "heading-flourish" }, "— ✧ —")
    ),
    h("div", { className: "details-grid" }, detailItems.map((item) =>
      h("article", { className: "detail-card", key: item.label },
        h("span", { className: "detail-icon" }, h(Icon, { name: item.icon, size: 20 })),
        h("span", { className: "detail-label" }, item.label),
        h("strong", { className: "detail-value" }, item.value),
        item.note && h("span", { className: "detail-note" }, item.note)
      )
    )),
    INVITATION.mapsUrl
      ? h("a", { className: "text-link map-link", href: INVITATION.mapsUrl, target: "_blank", rel: "noreferrer" }, "OPEN IN GOOGLE MAPS ", h(Icon, { name: "arrow", size: 16 }))
      : h("span", { className: "text-link map-link map-link-muted" }, "GOOGLE MAPS LINK TO BE ADDED")
  );
}

function Gallery({ onPhotoOpen }) {
  const photos = INVITATION.galleryPhotos.filter(Boolean);
  return h("section", { className: "gallery-section section-shell", id: "gallery" },
    h("div", { className: "section-heading" },
      h("span", { className: "eyebrow" }, "LITTLE MOMENTS, BIG LOVE"),
      h("h2", null, "A glimpse of us"),
      h("span", { className: "heading-flourish" }, "— ✧ —")
    ),
    photos.length
      ? h("div", { className: "gallery-grid" }, photos.map((photo, index) =>
        h("button", { className: "gallery-photo", onClick: () => onPhotoOpen(photo), key: photo, "aria-label": `View couple photograph ${index + 1}` },
          h("img", { src: photo, alt: `Isanka and Sachini, photograph ${index + 1}`, loading: "lazy" })
        )
      ))
      : h("div", { className: "gallery-grid gallery-grid-empty" },
        h("div", { className: "gallery-placeholder gallery-placeholder-tall" }, h(PhotoPlaceholder, null)),
        h("div", { className: "gallery-placeholder gallery-placeholder-square" }, h(PhotoPlaceholder, null)),
        h("div", { className: "gallery-placeholder gallery-placeholder-square gallery-placeholder-last" }, h(PhotoPlaceholder, null))
      ),
    !photos.length && h("p", { className: "subtle-note gallery-note" }, "Photographs will find their place here.")
  );
}

function RSVP() {
  const [status, setStatus] = React.useState("");
  const [attendance, setAttendance] = React.useState("accept");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!INVITATION.googleFormUrl) {
      setStatus("RSVP is not connected yet. Please call the bride or groom.");
      return;
    }
    const data = new FormData(form);
    const body = new URLSearchParams();
    Object.entries(INVITATION.googleFormFields).forEach(([key, entry]) => {
      const value = key === "attendance" ? (attendance === "accept" ? "Joyfully accepts" : "Regretfully declines") : data.get(key) || "";
      body.append(entry, value);
    });
    try {
      // Google does not let the page read its reply, so only network failures are detected.
      await fetch(INVITATION.googleFormUrl, { method: "POST", mode: "no-cors", body });
      setStatus("Thank you. Your reply has been sent.");
      form.reset();
      setAttendance("accept");
    } catch (error) {
      setStatus("We couldn't send your reply. Please call the bride or groom.");
    }
  }

  return h("section", { className: "rsvp-section section-shell", id: "rsvp" },
    h("div", { className: "section-heading" },
      h("span", { className: "eyebrow" }, "KINDLY REPLY"),
      h("h2", null, "Will you be joining us?"),
      h("p", { className: "rsvp-intro" }, "Your presence would mean the world to us.")
    ),
    h("form", { className: "rsvp-form", onSubmit: submit },
      h("label", { className: "form-field" }, h("span", null, "Your name"), h("input", { name: "guestName", type: "text", autoComplete: "name", placeholder: "Full name", required: true })),
      h("fieldset", { className: "attendance-field" },
        h("legend", null, "Will you be there?"),
        h("div", { className: "attendance-options" },
          h("label", { className: `attendance-choice${attendance === "accept" ? " selected" : ""}` }, h("input", { type: "radio", name: "attendance", value: "accept", checked: attendance === "accept", onChange: () => setAttendance("accept") }), "Joyfully accepts"),
          h("label", { className: `attendance-choice${attendance === "decline" ? " selected" : ""}` }, h("input", { type: "radio", name: "attendance", value: "decline", checked: attendance === "decline", onChange: () => setAttendance("decline") }), "Regretfully declines")
        )
      ),
      h("div", { className: "form-row" },
        h("label", { className: "form-field" }, h("span", null, "Number of guests"), h("select", { name: "guestCount", defaultValue: "1" }, [1, 2, 3, 4, 5, 6].map((number) => h("option", { value: number, key: number }, number)))),
        h("label", { className: "form-field" }, h("span", null, "Additional guest names"), h("input", { name: "additionalNames", type: "text", placeholder: "If applicable" }))
      ),
      h("label", { className: "form-field" }, h("span", null, "A note for us (optional)"), h("textarea", { name: "message", rows: 3, placeholder: "Share a little message..." })),
      h("button", { className: "button-primary", type: "submit" }, "SEND YOUR RSVP", h(Icon, { name: "arrow", size: 16 })),
      h("p", { className: "rsvp-status", role: "status", "aria-live": "polite" }, status),
      h("div", { className: "form-row call-row" },
        [["Call Bride", INVITATION.bridePhone], ["Call Groom", INVITATION.groomPhone]].map(([label, phone]) =>
          h("a", { className: "button-primary", key: label, href: phone ? `tel:${phone}` : undefined, "aria-disabled": !phone, onClick: () => { if (!phone) setStatus("The phone number will be added soon."); } }, label)
        )
      )
    )
  );
}

function FloatingNav({ active }) {
  const links = [
    ["home", "Home", "home"],
    ["story", "Our Story", "story"],
    ["gallery", "Gallery", "gallery"],
    ["location", "Location", "location"],
    ["rsvp", "RSVP", "rsvp"],
  ];
  return h("nav", { className: "floating-nav", "aria-label": "Invitation sections" }, links.map(([id, label, icon]) =>
    h("a", { className: `nav-link${active === id ? " nav-link-active" : ""}`, href: `#${id}`, key: id, "aria-current": active === id ? "location" : undefined },
      h("span", { className: "nav-icon" }, h(Icon, { name: icon, size: 18 })),
      h("span", { className: "nav-label" }, label)
    )
  ));
}

function MainInvitation({ onPhotoOpen }) {
  return h("main", { className: "invitation-main", id: "home" },
    h("div", { className: "top-ornament" }, h(BotanicalSprig, { className: "ornament-left" }), h("span", null, "✧"), h(BotanicalSprig, { className: "ornament-right" })),
    h("section", { className: "hero-section section-shell", id: "story" },
      h("div", { className: "hero-photo-wrap" },
        INVITATION.couplePhoto
          ? h("button", { className: "hero-photo-button", onClick: () => onPhotoOpen(INVITATION.couplePhoto), "aria-label": "View couple photograph" }, h("img", { className: "hero-photo", src: INVITATION.couplePhoto, alt: "Isanka and Sachini", fetchPriority: "high" }))
          : h(PhotoPlaceholder, { large: true }),
        h("span", { className: "photo-frame-corner frame-corner-tl" }),
        h("span", { className: "photo-frame-corner frame-corner-br" })
      ),
      h("div", { className: "hero-copy" },
        h("p", { className: "script-greeting" }, "Dear Friends & Family"),
        h("p", { className: "eyebrow" }, "TOGETHER WITH THEIR FAMILIES"),
        h("h1", { className: "hero-names" }, INVITATION.names[0], h("span", null, "&"), INVITATION.names[1]),
        h("p", { className: "hero-date" }, displayDate(INVITATION.date)),
        h("span", { className: "hero-flourish" }, "✧"),
        h("p", { className: "hero-message" }, "With full hearts, we invite you to join us as we begin our next chapter together."),
        h("a", { className: "text-link", href: "#location" }, "THE CELEBRATION DETAILS ", h(Icon, { name: "arrow", size: 15 }))
      )
    ),
    h("section", { className: "countdown-section section-shell" },
      h("div", { className: "section-heading compact-heading" }, h("span", { className: "eyebrow" }, "COUNTING DOWN TO FOREVER")),
      h(Countdown, null)
    ),
    h(Details, null),
    h(Gallery, { onPhotoOpen }),
    h(RSVP, null),
    h("footer", { className: "invitation-footer" },
      h("span", { className: "footer-sparkle" }, "✧"),
      h("p", null, "WITH LOVE,"),
      h("span", { className: "footer-names" }, "Isanka & Sachini"),
      h("span", { className: "footer-date" }, displayDate(INVITATION.date))
    ),
    h(FloatingNav, { active: useActiveSection() })
  );
}

function useActiveSection() {
  const [active, setActive] = React.useState("home");
  React.useEffect(() => {
    const targets = ["home", "story", "gallery", "location", "rsvp"].map((id) => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.2, 0.5] });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return active;
}

function App() {
  const [opened, setOpened] = React.useState(false);
  const [lightbox, setLightbox] = React.useState("");
  React.useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLightbox("");
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.classList.add("lightbox-open");
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("lightbox-open");
    };
  }, [lightbox]);
  function openInvitation() {
    setOpened(true);
    window.setTimeout(() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }), 420);
  }
  return h(React.Fragment, null,
    h("div", { className: `invitation-app${opened ? " invitation-app-opened" : ""}` },
      h(Opening, { onOpen: openInvitation }),
      h(MainInvitation, { onPhotoOpen: setLightbox })
    ),
    lightbox && h("div", { className: "lightbox", role: "dialog", "aria-modal": "true", "aria-label": "Couple photograph", onClick: () => setLightbox("") },
      h("button", { className: "lightbox-close", onClick: () => setLightbox(""), "aria-label": "Close photograph" }, h(Icon, { name: "close", size: 22 })),
      h("img", { src: lightbox, alt: "Isanka and Sachini", onClick: (event) => event.stopPropagation() })
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
