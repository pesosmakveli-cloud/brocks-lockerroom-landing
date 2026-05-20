import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Users, Lock, ArrowRight } from 'lucide-react';

const DISCORD_INVITE = 'https://discord.gg/kwA3DayNCz';

const brockImage =
  'https://res.cloudinary.com/dqdcxpn0t/image/upload/v1779298959/CF169EEA-2647-4034-807F-805AF6CC84B2_llgut3.jpg';

const ticketImages = [
  {
    title: 'Bryce Harper 2+ HRs',
    result: '$100 → $3,400 Cashed',
    image:
      'https://res.cloudinary.com/dqdcxpn0t/image/upload/v1779298753/0C4681E3-AE82-4B3B-A09E-6DD4C7711DF9_wf1kvp.jpg',
  },
  {
    title: 'Jarrett Allen 20+ Points',
    result: '$100 → $1,160 Cashed',
    image:
      'https://res.cloudinary.com/dqdcxpn0t/image/upload/v1779298760/7A161E23-E86D-47B9-9649-0605A7F949BA_vcprfy.jpg',
  },
  {
    title: 'James Harden 30+ Points',
    result: '$100 → $1,100 Cashed',
    image:
      'https://res.cloudinary.com/dqdcxpn0t/image/upload/v1779298952/2ADBB206-2351-4614-A7A0-8319BF802E49_my70tx.jpg',
  },
];

export default function LockerRoomLandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050403] text-white">
      <section className="relative flex min-h-screen items-center justify-center px-5 py-8 sm:px-8 lg:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(234,179,8,0.28),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(146,64,14,0.32),_transparent_36%)]" />
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/20 blur-3xl" />
        <div className="absolute bottom-12 right-8 h-56 w-56 rounded-full bg-amber-700/25 blur-3xl" />

        <div className="relative grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-white/5 px-4 py-2 text-sm text-white/80 shadow-lg backdrop-blur">
              <Flame className="h-4 w-4 text-yellow-400" />
              Free picks. Real slips. Gold-standard motion.
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                Join The <span className="text-yellow-400">LockerRoom</span>
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
                Tap into the sports community built around free picks, winning
                slips, leaderboard battles, and daily sports talk.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow-500 px-6 py-4 text-base font-black text-black shadow-2xl shadow-yellow-500/25 transition hover:scale-[1.02] hover:bg-yellow-400"
              >
                Join Free Discord
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>

              <a
                href="#cashes"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-yellow-400/20 bg-white/5 px-6 py-4 text-base font-bold text-white/90 backdrop-blur transition hover:bg-white/10"
              >
                See Recent Cashes
              </a>
            </div>

            <div className="grid max-w-xl grid-cols-3 gap-3">
              <Stat number="Free" label="Daily Picks" />
              <Stat number="24/7" label="Sports Talk" />
              <Stat number="Top" label="Leaderboard" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-yellow-500/40 via-white/10 to-amber-800/30 blur-xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-yellow-400/15 bg-[#11100b]/90 p-3 shadow-2xl backdrop-blur">
              <img
                src={brockImage}
                alt="Brock holding cash"
                className="h-[560px] w-full rounded-[1.6rem] object-cover object-center"
              />

              <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-yellow-400/20 bg-black/60 p-5 backdrop-blur-md">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">
                  Brocks LockerRoom
                </p>
                <h2 className="mt-1 text-3xl font-black">
                  The motion starts here.
                </h2>
                <p className="mt-2 text-sm text-white/70">
                  Free picks, winning slips, and community energy every day.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="cashes"
        className="relative bg-[#080604] px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
              Proof Of Motion
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              Recent Cashes
            </h2>
            <p className="mt-4 leading-relaxed text-white/65">
              The slips speak for themselves. Here’s a look at some of the
              motion we’ve been building.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {ticketImages.map((ticket) => (
              <div
                key={ticket.title}
                className="group rounded-[1.6rem] border border-yellow-400/15 bg-white/[0.04] p-3 shadow-2xl transition hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div className="flex h-96 items-center justify-center overflow-hidden rounded-[1.25rem] border border-yellow-500/10 bg-black/80">
                  <img
                    src={ticket.image}
                    alt={ticket.title}
                    className="max-h-full max-w-full object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-3">
                  <h3 className="text-lg font-black">{ticket.title}</h3>
                  <p className="mt-1 font-bold text-yellow-300">
                    {ticket.result}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-white/40">
            Results vary. Nothing is guaranteed. We share picks, slips, and
            sports opinions for entertainment.
          </p>
        </div>
      </section>

      <section
        id="inside"
        className="relative bg-[#0b0804] px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
              Inside The Server
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              Built for people who want to be tapped in.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Feature
              icon={<Flame />}
              title="Free Picks"
              text="Daily plays and slip ideas shared with the community."
            />
            <Feature
              icon={<Trophy />}
              title="Winning Slips"
              text="Proof, highlights, and big hits from the LockerRoom."
            />
            <Feature
              icon={<Users />}
              title="Community"
              text="Sports talk, reactions, leaderboard updates, and real motion."
            />
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[2rem] border border-yellow-400/15 bg-gradient-to-r from-yellow-600/20 via-white/5 to-amber-800/20 p-6 sm:p-8 md:flex-row">
            <div>
              <h3 className="text-2xl font-black sm:text-3xl">
                Stop watching from the outside.
              </h3>
              <p className="mt-2 text-white/70">
                Join the free Discord and tap into the LockerRoom today.
              </p>
            </div>

            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow-500 px-6 py-4 font-black text-black transition hover:scale-[1.02] hover:bg-yellow-400"
            >
              Join The Discord
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-white/40">
            <Lock className="h-4 w-4" />
            For entertainment purposes only. Bet responsibly. Must be 21+ where
            applicable. No picks are guaranteed.
          </p>
        </div>
      </section>
    </main>
  );
}

function Stat({ number, label }) {
  return (
    <div className="rounded-2xl border border-yellow-400/15 bg-white/[0.05] p-4 text-center backdrop-blur">
      <div className="text-xl font-black text-white">{number}</div>
      <div className="mt-1 text-xs text-white/55">{label}</div>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="rounded-[1.5rem] border border-yellow-400/15 bg-white/[0.05] p-6 shadow-xl backdrop-blur">
      <div className="mb-5 inline-flex rounded-2xl border border-yellow-400/20 bg-yellow-500/15 p-3 text-yellow-300">
        {React.cloneElement(icon, { className: 'h-6 w-6' })}
      </div>

      <h3 className="text-xl font-black">{title}</h3>
      <p className="mt-2 leading-relaxed text-white/65">{text}</p>
    </div>
  );
}
