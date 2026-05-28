import React, { useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarHeart,
  ChevronRight,
  Coffee,
  Gamepad2,
  Gift,
  Heart,
  Mail,
  MapPin,
  PartyPopper,
  Pizza,
  Popcorn,
  RotateCcw,
  Sparkles,
  Utensils,
} from "lucide-react";

const YOUR_EMAIL = "brandonbaldeen@gmail.com";

function Button({ className = "", variant = "default", children, ...props }) {
  const base = "inline-flex items-center justify-center transition-all duration-200 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "",
    outline: "border border-white/10 bg-white/5 hover:bg-white/10",
  };

  return (
    <button className={`${base} ${variants[variant] || ""} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Card({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

const dateTypes = [
  {
    id: "dinner",
    title: "Dinner Date",
    subtitle: "Food, vibes, and me pretending I didn’t check the menu already.",
    icon: Utensils,
  },
  {
    id: "movie",
    title: "Movie Night",
    subtitle: "You pick the movie. I’ll pretend I’m not falling asleep halfway.",
    icon: Popcorn,
  },
  {
    id: "coffee",
    title: "Coffee & Sweet Treats",
    subtitle: "A cute little date with a 92% chance of dessert.",
    icon: Coffee,
  },
  {
    id: "games",
    title: "Game / Activity Date",
    subtitle: "Friendly competition. Very limited sore-loser allegations.",
    icon: Gamepad2,
  },
  {
    id: "surprise",
    title: "Surprise Me",
    subtitle: "Dangerous choice. Romantic chaos may occur.",
    icon: Gift,
  },
  {
    id: "pizza",
    title: "Pizza & Chill",
    subtitle: "Low pressure. High cheese. Elite decision-making.",
    icon: Pizza,
  },
];

const funnyNoLines = [
  "No? That button looks suspicious. Try again.",
  "Careful. The No button has started moving like it pays rent.",
  "Denied. The No button has entered witness protection.",
  "Bold choice. The Yes button has filed an appeal.",
  "No is currently unavailable due to excessive cuteness.",
  "System error: girlfriend must select happiness.",
];

export function buildEmailBody({ selectedDate, selectedDateTypeTitle, note }) {
  return [
    "Dear Brandon,",
    "",
    "This email confirms that your girlfriend has reviewed your highly professional, definitely-not-desperate date proposal and has selected:",
    "",
    `Date: ${selectedDate || "Not selected"}`,
    `Date Type: ${selectedDateTypeTitle || "Not selected"}`,
    note ? `Special Note: ${note}` : "Special Note: She chose to remain mysterious.",
    "",
    "Please prepare accordingly. Snacks, compliments, and good behavior are strongly recommended.",
    "",
    "Regards,",
    "The Date Approval Department 💘",
  ].join("\n");
}

export function buildEmailTemplateParams({ selectedDate, selectedDateTypeTitle, note }) {
  return {
    to_email: YOUR_EMAIL,
    to_name: "Brandon",
    selected_date: selectedDate || "Not selected",
    date_type: selectedDateTypeTitle || "Not selected",
    special_note: note || "She chose to remain mysterious.",
    message: buildEmailBody({ selectedDate, selectedDateTypeTitle, note }),
  };
}

function runSelfChecks() {
  const bodyWithNote = buildEmailBody({
    selectedDate: "2026-06-01",
    selectedDateTypeTitle: "Dinner Date",
    note: "Bring flowers.",
  });

  const bodyWithoutNote = buildEmailBody({
    selectedDate: "2026-06-02",
    selectedDateTypeTitle: "Movie Night",
    note: "",
  });

  console.assert(bodyWithNote.includes("Date: 2026-06-01"), "Email body should include the selected date.");
  console.assert(bodyWithNote.includes("Date Type: Dinner Date"), "Email body should include the selected date type.");
  console.assert(bodyWithNote.includes("Special Note: Bring flowers."), "Email body should include the custom note.");
  console.assert(bodyWithoutNote.includes("She chose to remain mysterious."), "Email body should include fallback note text.");

  const params = buildEmailTemplateParams({
    selectedDate: "2026-06-03",
    selectedDateTypeTitle: "Coffee & Sweet Treats",
    note: "Dessert is mandatory.",
  });

  console.assert(params.to_email === YOUR_EMAIL, "Email params should include Brandon's email.");
  console.assert(params.selected_date === "2026-06-03", "Email params should include selected date.");
  console.assert(params.date_type === "Coffee & Sweet Treats", "Email params should include selected date type.");
  console.assert(params.special_note === "Dessert is mandatory.", "Email params should include the special note.");
  console.assert(params.message.includes("Dessert is mandatory."), "Message should include the special note.");
}

if (typeof window !== "undefined") {
  runSelfChecks();
}

function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 34 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: -40, opacity: 0, rotate: 0 }}
          animate={{ y: "110vh", opacity: [0, 1, 1, 0], rotate: 360 }}
          transition={{
            duration: 3.8 + (i % 5) * 0.35,
            delay: (i % 12) * 0.08,
            repeat: Infinity,
            repeatDelay: 1.5,
          }}
          className="absolute h-3 w-3 rounded-sm bg-white/80"
          style={{ left: `${(i * 37) % 100}%` }}
        />
      ))}
    </div>
  );
}

export default function DateInviteWebsite() {
  const [step, setStep] = useState(1);
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const selectedDateType = dateTypes.find((item) => item.id === selectedType);

  const minDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().split("T")[0];
  }, []);

  function moveNoButton() {
    const count = noHoverCount + 1;
    setNoHoverCount(count);

    const positions = [
      { x: 115, y: -68 },
      { x: -105, y: 70 },
      { x: 78, y: 92 },
      { x: -118, y: -78 },
      { x: 0, y: -118 },
      { x: 0, y: 0 },
    ];

    setNoPosition(positions[count % positions.length]);
  }

  function acceptDate() {
    setAccepted(true);
    setStep(2);
  }

  async function sendRealEmail() {
    if (!selectedDate || !selectedType || sending) return;

    setSending(true);
    setSent(false);
    setSendError("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSending(false);
      setSendError("EmailJS is not configured yet. Add your VITE_EMAILJS values to .env.local and restart the site.");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        buildEmailTemplateParams({
          selectedDate,
          selectedDateTypeTitle: selectedDateType?.title || "",
          note,
        }),
        { publicKey }
      );

      setSent(true);
    } catch (error) {
      setSendError(error?.text || "The email could not be sent. Check your EmailJS service, template, and public key.");
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setStep(1);
    setNoHoverCount(0);
    setNoPosition({ x: 0, y: 0 });
    setAccepted(false);
    setSelectedDate("");
    setSelectedType("");
    setNote("");
    setSent(false);
    setSending(false);
    setSendError("");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#180716] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-pink-500/30 blur-3xl" />
        <div className="absolute right-[-8rem] top-36 h-[28rem] w-[28rem] rounded-full bg-rose-300/20 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/20 blur-3xl" />
      </div>

      {accepted && <Confetti />}

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center justify-center">
        <Card className="w-full overflow-hidden rounded-[2.5rem] border-white/10 bg-white/10 text-white shadow-2xl shadow-black/30 backdrop-blur-2xl">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <aside className="relative hidden min-h-[680px] overflow-hidden bg-gradient-to-br from-pink-500 via-rose-500 to-fuchsia-700 p-10 lg:block">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.35),transparent_25%),radial-gradient(circle_at_70%_65%,rgba(255,255,255,.22),transparent_24%)]" />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-xl">
                      <Heart size={16} className="fill-white" />
                      Official girlfriend portal
                    </div>
                    <h1 className="text-5xl font-black leading-tight tracking-tight">
                      One very serious question.
                      <br />
                      Zero pressure.
                      <br />
                      Mostly.
                    </h1>
                    <p className="mt-5 max-w-sm text-lg text-white/80">
                      This website was reviewed by the International Council of Cute Date Requests and rated suspiciously adorable.
                    </p>
                  </div>

                  <div className="rounded-[2rem] bg-white/15 p-6 backdrop-blur-xl">
                    <div className="flex items-center gap-3">
                      <CalendarHeart className="fill-white/20" size={36} />
                      <div>
                        <p className="font-semibold">Current status</p>
                        <p className="text-sm text-white/75">Awaiting girlfriend approval</p>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              <div className="relative min-h-[680px] p-6 sm:p-10">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-rose-600">
                      <Sparkles size={22} />
                    </div>
                    <div>
                      <p className="text-sm text-white/50">Date Request #{String(noHoverCount + 1).padStart(3, "0")}</p>
                      <p className="font-semibold">Brandon's Romantic Application</p>
                    </div>
                  </div>
                  <button
                    onClick={reset}
                    className="rounded-full border border-white/10 bg-white/5 p-3 text-white/60 hover:text-white"
                    aria-label="Reset"
                  >
                    <RotateCcw size={18} />
                  </button>
                </div>

                <div className="mb-8 grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className={`h-2 rounded-full ${step >= item ? "bg-pink-300" : "bg-white/10"}`} />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -24 }}
                      transition={{ duration: 0.35 }}
                      className="flex min-h-[500px] flex-col justify-center"
                    >
                      <div className="mx-auto mb-8 grid h-24 w-24 place-items-center rounded-[2rem] bg-pink-400/20 text-pink-200">
                        <Heart className="fill-pink-300" size={46} />
                      </div>

                      <h2 className="text-center text-4xl font-black tracking-tight sm:text-5xl">Will you go on a date with me?</h2>
                      <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-8 text-white/65">
                        Please answer carefully. The No button has been acting very immature and cannot be trusted around happiness.
                      </p>

                      <div className="relative mx-auto mt-12 flex min-h-[170px] w-full max-w-md items-center justify-center gap-5">
                        <Button
                          onClick={acceptDate}
                          className="h-16 min-w-36 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-9 text-lg font-bold text-white shadow-xl shadow-pink-500/25 hover:scale-105"
                        >
                          Yes 💖
                        </Button>

                        <motion.button
                          type="button"
                          onMouseEnter={moveNoButton}
                          onFocus={moveNoButton}
                          onClick={moveNoButton}
                          animate={{ x: noPosition.x, y: noPosition.y }}
                          transition={{ type: "spring", stiffness: 260, damping: 18 }}
                          className={`h-16 min-w-36 rounded-full border border-white/15 bg-white px-9 text-lg font-bold text-rose-600 shadow-xl ${
                            noHoverCount >= 3 ? "absolute z-20 scale-110" : "relative"
                          }`}
                        >
                          No 🙄
                        </motion.button>
                      </div>

                      <p className="mt-4 text-center text-sm text-pink-100/70">
                        {funnyNoLines[Math.min(noHoverCount, funnyNoLines.length - 1)]}
                      </p>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -24 }}
                      transition={{ duration: 0.35 }}
                      className="flex min-h-[500px] flex-col justify-center"
                    >
                      <div className="mb-7 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-2 text-sm text-emerald-200">
                        <PartyPopper size={16} />
                        Excellent choice. Very wise. Very beautiful.
                      </div>

                      <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Pick our date day</h2>
                      <p className="mt-4 max-w-xl text-lg leading-8 text-white/65">
                        Select an upcoming date. Management requires at least one day for me to panic-plan and pretend I am calm.
                      </p>

                      <label className="mt-10 block">
                        <span className="mb-3 block text-sm font-medium uppercase tracking-[0.25em] text-pink-200">Date</span>
                        <input
                          type="date"
                          min={minDate}
                          value={selectedDate}
                          onChange={(event) => setSelectedDate(event.target.value)}
                          className="h-16 w-full rounded-3xl border border-white/10 bg-white/10 px-5 text-lg text-white outline-none ring-pink-300/40 [color-scheme:dark] focus:ring-4"
                        />
                      </label>

                      <div className="mt-8 flex justify-end">
                        <Button
                          disabled={!selectedDate}
                          onClick={() => setStep(3)}
                          className="h-14 rounded-full bg-white px-7 text-base font-bold text-rose-600 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Continue to date type <ChevronRight className="ml-2" size={18} />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -24 }}
                      transition={{ duration: 0.35 }}
                    >
                      <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Choose the date vibe</h2>
                      <p className="mt-4 max-w-xl text-lg leading-8 text-white/65">
                        Choose carefully. This selection may be used as evidence that I am, in fact, trying.
                      </p>

                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {dateTypes.map(({ id, title, subtitle, icon: Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setSelectedType(id)}
                            className={`rounded-[1.75rem] border p-5 text-left transition hover:scale-[1.02] ${
                              selectedType === id ? "border-pink-300 bg-pink-300/20" : "border-white/10 bg-white/[0.06] hover:bg-white/[0.1]"
                            }`}
                          >
                            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-rose-600">
                              <Icon size={23} />
                            </div>
                            <h3 className="text-lg font-bold">{title}</h3>
                            <p className="mt-2 text-sm leading-6 text-white/60">{subtitle}</p>
                          </button>
                        ))}
                      </div>

                      <label className="mt-7 block">
                        <span className="mb-3 block text-sm font-medium uppercase tracking-[0.25em] text-pink-200">Optional royal decree</span>
                        <textarea
                          value={note}
                          onChange={(event) => setNote(event.target.value)}
                          placeholder="Example: Bring flowers. Wear the nice shirt. Do not be late."
                          className="min-h-28 w-full resize-none rounded-3xl border border-white/10 bg-white/10 p-5 text-white outline-none ring-pink-300/40 placeholder:text-white/35 focus:ring-4"
                        />
                      </label>

                      <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                        <div className="flex items-start gap-3">
                          <MapPin className="mt-1 text-pink-200" size={22} />
                          <div>
                            <p className="font-semibold">Date summary</p>
                            <p className="mt-1 text-white/60">
                              {selectedDate ? `Date: ${selectedDate}` : "Date: waiting for selection"} · {selectedDateType ? selectedDateType.title : "Vibe: pending"}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
                        <Button
                          variant="outline"
                          onClick={() => setStep(2)}
                          className="h-14 rounded-full border-white/10 bg-white/5 px-7 text-white hover:bg-white/10"
                        >
                          Back
                        </Button>
                        <Button
                          disabled={!selectedDate || !selectedType || sending}
                          onClick={sendRealEmail}
                          className="h-14 w-full rounded-full bg-gradient-to-r from-pink-400 to-rose-500 px-7 text-base font-bold text-white shadow-xl shadow-pink-500/20 sm:w-auto disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Mail className="mr-2" size={18} />
                          {sending ? "Sending the romantic evidence..." : "Send to Brandon"}
                        </Button>
                      </div>

                      {sent && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6 rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-5 text-emerald-100"
                        >
                          Success. The email was sent to Brandon. If he doesn’t respond quickly, please know he is either smiling too hard or pretending to be calm.
                        </motion.div>
                      )}

                      {sendError && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6 rounded-3xl border border-red-300/20 bg-red-300/10 p-5 text-red-100"
                        >
                          {sendError}
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
