export default function SomewhereGoodWebsite() {
  const taps = [
    { name: 'Coastal Lager', style: 'Lager', abv: '4.5%' },
    { name: 'Paradise Pale Ale', style: 'Pale Ale', abv: '5.2%' },
    { name: 'Hinterland IPA', style: 'IPA', abv: '6.4%' },
    { name: 'Gold Coast XPA', style: 'XPA', abv: '5.0%' },
    { name: 'Pacific Pilsner', style: 'Pilsner', abv: '4.8%' },
    { name: 'Sunset Amber', style: 'Amber Ale', abv: '5.4%' },
    { name: 'House Dry Cider', style: 'Cider', abv: '4.5%' },
    { name: 'Seasonal Rotator', style: 'Guest Tap', abv: 'Varies' },
  ];

  const features = [
    {
      title: 'Self-service taps',
      text: 'Pour your own beer by the glass, sample a little, or settle into a full pour at your own pace.',
    },
    {
      title: 'Warm indoor-outdoor feel',
      text: 'Deep green tones, timber, brass details, and a relaxed layout inspired by the reference imagery.',
    },
    {
      title: 'Surfers Paradise address',
      text: '2 Halen Street, Surfers Paradise.',
    },
  ];

  const hours = [
    ['Mon–Thu', '3pm – late'],
    ['Fri', '12pm – late'],
    ['Sat', '12pm – late'],
    ['Sun', '12pm – 10pm'],
  ];

  return (
    <div className="min-h-screen bg-[#f4ecdf] text-[#203229]">
      <section className="relative overflow-hidden bg-[#203229] text-[#f8f2e8]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(199,152,92,.35),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(140,74,39,.38),transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-6">
          <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
            <div className="text-sm uppercase tracking-[0.35em] text-[#d9c2a0]">somewhere good</div>
            <nav className="hidden gap-6 text-sm md:flex">
              <a href="#about" className="hover:text-[#d9c2a0]">About</a>
              <a href="#taps" className="hover:text-[#d9c2a0]">Taps</a>
              <a href="#patio" className="hover:text-[#d9c2a0]">Patio</a>
              <a href="#drinks" className="hover:text-[#d9c2a0]">Drinks</a>
              <a href="#bookings" className="hover:text-[#d9c2a0]">Bookings</a>
              <a href="#visit" className="hover:text-[#d9c2a0]">Visit</a>
            </nav>
          </header>

          <div className="grid gap-12 py-16 md:grid-cols-[1.05fr_.95fr] md:py-24">
            <div className="max-w-xl self-center">
              <div className="inline-flex rounded-full border border-[#d9c2a0]/30 bg-[#d9c2a0]/10 px-4 py-2 text-sm text-[#eadcc8]">
                self-pour taproom · surfers paradise
              </div>
              <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-7xl">
                A moody neighbourhood bar with self-service beer on tap.
              </h1>
              <p className="mt-6 text-lg leading-8 text-[#eadcc8]">
                somewhere good blends earthy greens, warm timber, soft brass and a social indoor-outdoor layout designed for long afternoons and easy nights.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#visit" className="rounded-full bg-[#c7985c] px-6 py-3 font-medium text-[#203229] transition hover:scale-[1.02]">Plan your visit</a>
                <a href="#drinks" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10">See what’s on tap</a>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-[#2b4337] p-4 shadow-2xl md:col-span-2">
                <img src="/IMG_4298.PNG" alt="somewhere good interior inspiration" className="h-[340px] w-full rounded-[1.5rem] object-cover" />
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-[#2b4337] p-4 shadow-2xl">
                <div className="flex h-[230px] flex-col justify-between rounded-[1.5rem] bg-[#355346] p-5">
                  <div className="text-sm uppercase tracking-[0.2em] text-[#eadcc8]">brand palette</div>
                  <div className="space-y-3">
                    <div className="h-12 rounded-2xl bg-[#c7985c]" />
                    <div className="h-12 rounded-2xl bg-[#8c4a27]" />
                    <div className="h-12 rounded-2xl bg-[#203229]" />
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-[#f0e3d1] p-4 shadow-2xl md:translate-y-6">
                <div className="flex h-[230px] flex-col rounded-[1.5rem] bg-[#efe3cf] p-5 text-[#203229]">
                  <div className="mb-4 text-sm uppercase tracking-[0.2em] text-[#8c4a27]">logo</div>
                  <div className="flex flex-1 items-center justify-center rounded-[1.25rem] border border-[#d8c2a3] text-center text-3xl font-semibold lowercase tracking-[0.2em] text-[#203229]">
                    somewhere good
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-[#d9cdbd] bg-[#fbf7f1] p-7 shadow-sm">
              <h3 className="text-xl font-semibold text-[#203229]">{item.title}</h3>
              <p className="mt-3 leading-7 text-[#4b5a52]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="taps" className="bg-[#2b4337] text-[#f8f2e8]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-[#d9c2a0]">on tap</div>
              <h2 className="mt-4 text-4xl font-semibold">Self-pour beer, built into the experience.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#e5d8c6]">
                Guests can move at their own pace, sample a few options, and settle into the kind of night that feels easy from first pour to last round.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[#f4ecdf] p-6 text-[#203229] shadow-xl">
              <div className="mb-4 text-sm uppercase tracking-[0.25em] text-[#8c4a27]">tap wall</div>
              <div className="space-y-3">
                {taps.map((tap) => (
                  <div key={tap.name} className="flex items-center justify-between rounded-2xl border border-[#e1d6c8] px-4 py-4">
                    <div>
                      <div className="font-medium">{tap.name}</div>
                      <div className="text-xs uppercase tracking-wide text-[#7a746d]">{tap.style} · {tap.abv}</div>
                    </div>
                    <span className="text-sm text-[#8c4a27]">self-pour</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="patio" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 items-center md:grid-cols-2">
          <div className="relative overflow-hidden rounded-[2.2rem] shadow-2xl">
            <img src="/IMG_4301.PNG" alt="somewhere good patio deck" className="h-[460px] w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(32,50,41,.86),rgba(32,50,41,.2))]" />
            <div className="absolute bottom-10 left-10 right-10 grid grid-cols-3 gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="h-20 w-20 rounded-full bg-[#8c4a27] shadow-xl" />
                <div className="h-4 w-28 rounded bg-[#476b59]" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="h-20 w-20 rounded-full bg-[#c7985c] shadow-xl" />
                <div className="h-4 w-28 rounded bg-[#476b59]" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="h-20 w-20 rounded-full bg-[#8c4a27] shadow-xl" />
                <div className="h-4 w-28 rounded bg-[#476b59]" />
              </div>
            </div>
            <div className="absolute bottom-32 right-16 flex gap-5">
              <div className="h-20 w-6 rounded-full bg-black/80" />
              <div className="h-20 w-6 rounded-full bg-black/80" />
              <div className="h-20 w-6 rounded-full bg-black/80" />
            </div>
            <div className="absolute top-6 left-6 rounded-full bg-[#203229]/70 px-4 py-2 text-sm uppercase tracking-[0.2em] text-[#eadcc8] backdrop-blur">
              somewhere good patio
            </div>
            <div className="absolute bottom-6 left-6 max-w-md text-[#f8f2e8]">
              <div className="text-2xl font-semibold">Outdoor beer deck</div>
              <p className="mt-1 text-sm text-[#e6d7c3]">Shade sails, timber deck seating, greenery and a relaxed crowd enjoying self-pour beers.</p>
            </div>
          </div>

          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-[#8c4a27]">patio experience</div>
            <h2 className="mt-4 text-4xl font-semibold text-[#203229]">A Surfers Paradise beer deck.</h2>
            <p className="mt-6 text-lg leading-8 text-[#4b5a52]">
              The patio at <strong>somewhere good</strong> transforms the existing timber deck into a lively social space. Round timber tables, brass lighting, greenery planters and relaxed seating create a casual beer-garden feel right in the heart of Surfers Paradise.
            </p>
            <p className="mt-4 text-lg leading-8 text-[#4b5a52]">
              Guests grab a glass, pour from the self-service taps inside, and move outside to enjoy the open-air deck under shade sails with friends.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#efe3cf] p-5">
                <div className="font-semibold">Seating</div>
                <div className="text-sm text-[#5c6b62]">timber tables + bar stools</div>
              </div>
              <div className="rounded-2xl bg-[#efe3cf] p-5">
                <div className="font-semibold">Lighting</div>
                <div className="text-sm text-[#5c6b62]">warm festoon evening lights</div>
              </div>
              <div className="rounded-2xl bg-[#efe3cf] p-5">
                <div className="font-semibold">Plants</div>
                <div className="text-sm text-[#5c6b62]">olive + native greenery</div>
              </div>
              <div className="rounded-2xl bg-[#efe3cf] p-5">
                <div className="font-semibold">Vibe</div>
                <div className="text-sm text-[#5c6b62]">casual beer garden</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="drinks" className="bg-[#f8f3ea]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_.95fr]">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-[#8c4a27]">drinks menu</div>
              <h2 className="mt-4 text-4xl font-semibold text-[#203229]">What’s on tap</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4b5a52]">
                A rotating tap list with easy-drinking classics, hop-forward options and guest pours. The self-pour format lets guests taste more and find a favourite.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {taps.map((beer) => (
                  <div key={beer.name} className="rounded-[1.5rem] border border-[#dfd3c3] bg-white p-5 shadow-sm">
                    <div className="text-lg font-semibold text-[#203229]">{beer.name}</div>
                    <div className="mt-1 text-sm uppercase tracking-wide text-[#8c4a27]">{beer.style}</div>
                    <div className="mt-3 text-sm text-[#5c6b62]">ABV {beer.abv}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-[#203229] p-6 text-[#f8f2e8] shadow-xl">
              <div className="text-sm uppercase tracking-[0.3em] text-[#d9c2a0]">how it works</div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">1. Grab a glass</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">2. Choose a tap</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">3. Pour as little or as much as you like</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">4. Settle in inside or on the deck</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="bookings" className="bg-[#2b4337] text-[#f8f2e8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-[#d9c2a0]">events & bookings</div>
            <h2 className="mt-4 text-4xl font-semibold">Reserve a table or the patio.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#e5d8c6]">
              somewhere good is designed for casual catch-ups, birthday drinks and laid-back group bookings. The patio and indoor bar can both anchor a relaxed event with self-pour beer at the centre of it.
            </p>
          </div>
          <div className="rounded-[2rem] bg-[#f4ecdf] p-6 text-[#203229] shadow-xl">
            <div className="text-sm uppercase tracking-[0.25em] text-[#8c4a27]">booking request</div>
            <div className="mt-5 space-y-3">
              <input placeholder="Name" className="w-full rounded-xl border border-[#ddcfbe] bg-white px-4 py-3 outline-none" />
              <input placeholder="Email" className="w-full rounded-xl border border-[#ddcfbe] bg-white px-4 py-3 outline-none" />
              <input placeholder="Group size" className="w-full rounded-xl border border-[#ddcfbe] bg-white px-4 py-3 outline-none" />
              <textarea placeholder="Tell us about your booking" rows={4} className="w-full rounded-xl border border-[#ddcfbe] bg-white px-4 py-3 outline-none" />
              <button className="w-full rounded-xl bg-[#c7985c] px-4 py-3 font-semibold text-[#203229]">Request booking</button>
            </div>
          </div>
        </div>
      </section>

      <section id="visit" className="bg-[#203229] text-[#f8f2e8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-[#d9c2a0]">visit</div>
            <h2 className="mt-4 text-4xl font-semibold">somewhere good</h2>
            <p className="mt-5 text-lg leading-8 text-[#eadcc8]">
              2 Halen Street<br />
              Surfers Paradise
            </p>
            <p className="mt-5 max-w-lg leading-8 text-[#eadcc8]">
              A self-service taproom with an indoor bar, outdoor patio and a polished neighbourhood feel.
            </p>
          </div>
          <div className="grid gap-6">
            <div className="rounded-[2rem] bg-[#f4ecdf] p-6 text-[#203229] shadow-xl">
              <div className="text-sm uppercase tracking-[0.25em] text-[#8c4a27]">opening hours</div>
              <div className="mt-5 space-y-4">
                {hours.map(([day, time]) => (
                  <div key={day} className="flex items-center justify-between rounded-2xl border border-[#e1d6c8] px-4 py-4">
                    <span className="font-medium">{day}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-xl">
              <iframe
                title="somewhere good map"
                src="https://maps.google.com/maps?q=2%20Halen%20Street%20Surfers%20Paradise&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-[300px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
