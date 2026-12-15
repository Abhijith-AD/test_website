const products = [
  { icon: '🥣', name: 'Dry Kibble', text: 'Crunchy salmon kibble that keeps teeth clean and bellies full.', price: '$24.99 / 2 kg' },
  { icon: '🐟', name: 'Wet Pâté', text: 'Smooth tuna and chicken pâté, 12 cans of pure comfort.', price: '$18.99 / 12 cans' },
  { icon: '🐱', name: 'Kitten Formula', text: 'Extra protein and DHA for growing kittens up to 12 months.', price: '$21.99 / 1.5 kg' },
];

const benefits = [
  { icon: '🍗', name: 'Real meat first', text: 'Fish or chicken is always the first ingredient. No fillers.' },
  { icon: '🩺', name: 'Vet-approved', text: 'Every recipe is balanced and checked by veterinary nutritionists.' },
  { icon: '🚚', name: 'Free delivery', text: 'Free shipping on every order, straight to your door.' },
];

const testimonials = [
  { quote: 'My picky Persian finally cleans her bowl every night.', by: 'Priya, owner of Mochi' },
  { quote: "Our kitten loves the formula and the vet says he's growing perfectly.", by: 'Daniel, owner of Biscuit' },
];

const btn = 'inline-block rounded-full bg-pink px-[1.4rem] py-[0.7rem] font-bold text-white no-underline shadow-[0_0_18px_rgba(255,42,109,0.5)] hover:bg-magenta focus-visible:bg-magenta';
const section = 'px-5 py-16';
const h2 = 'mb-8 text-center text-[clamp(2.2rem,6vw,3.5rem)] text-magenta';
const grid = 'mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3';
const card = 'flex flex-col gap-2 rounded-2xl border-t-4 border-teal bg-white p-6 shadow-[0_6px_20px_rgba(43,11,74,0.12)]';

function Card({ className, icon, name, text, children }) {
  return (
    <li className={`${card} ${className}`}>
      <span className="text-[2.5rem]" aria-hidden="true">{icon}</span>
      <h3 className="text-[1.9rem] text-purple">{name}</h3>
      <p>{text}</p>
      {children}
    </li>
  );
}

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b-2 border-teal bg-night px-5 py-3 text-text sm:justify-between">
        <a className="font-heading text-[1.8rem] leading-none tracking-[0.04em] text-sun no-underline" href="#top">🐟 Whisker Feast</a>
        <nav aria-label="Main" className="flex gap-5 font-semibold">
          <a className="hover:text-teal focus-visible:text-teal" href="#products">Products</a>
          <a className="hover:text-teal focus-visible:text-teal" href="#why">Why us</a>
          <a className="hover:text-teal focus-visible:text-teal" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero relative min-h-[80vh] overflow-hidden bg-[linear-gradient(180deg,var(--color-night)_0%,var(--color-purple)_35%,var(--color-magenta)_62%,var(--color-pink)_78%,var(--color-orange)_100%)] px-5 pt-16 pb-[26vh] text-center text-text *:relative *:z-1">
          <h1 className="mb-4 text-[clamp(3rem,11vw,7.5rem)] leading-[0.9] uppercase text-shadow-[0_0_6px_var(--color-pink),0_0_18px_var(--color-pink),0_0_40px_var(--color-magenta),4px_4px_0_var(--color-teal)]">
            Dinner your cat will purr for
          </h1>
          <p className="mx-auto mb-7 max-w-xl text-[1.15rem]">
            Whisker Feast makes cat food with real fish and chicken as the first ingredient. Vet-approved recipes, delivered free to your door.
          </p>
          <a className={btn} href="#products">Shop now</a>
        </section>

        <section id="products" aria-labelledby="products-title" className={section}>
          <h2 id="products-title" className={h2}>Our food</h2>
          <ul className={grid}>
            {products.map((p) => (
              <Card key={p.name} className="product" {...p}>
                <p className="text-[1.4rem] font-bold text-pink">{p.price}</p>
                <a className={`${btn} mt-auto self-start`} href="#contact">Order</a>
              </Card>
            ))}
          </ul>
        </section>

        <section id="why" aria-labelledby="why-title" className={`${section} bg-[#fdeef4]`}>
          <h2 id="why-title" className={h2}>Why Whisker Feast</h2>
          <ul className={grid}>
            {benefits.map((b) => <Card key={b.name} className="benefit" {...b} />)}
          </ul>
        </section>

        <section aria-labelledby="reviews-title" className={section}>
          <h2 id="reviews-title" className={h2}>Happy cats, happy humans</h2>
          {testimonials.map((t) => (
            <blockquote key={t.by} className="mx-auto mb-6 max-w-[40rem] rounded-lg border-l-4 border-pink bg-white px-6 py-5 text-[1.1rem]">
              “{t.quote}”
              <cite className="mt-2 block font-semibold text-magenta not-italic">{t.by}</cite>
            </blockquote>
          ))}
        </section>

        <section id="contact" aria-labelledby="contact-title" className={`${section} bg-linear-to-b from-purple to-night text-center text-text`}>
          <h2 id="contact-title" className={`${h2} text-sun!`}>Order or say hello</h2>
          <p className="mb-6">
            Email us your order and we'll deliver within 3 days.<br />
            <a className="underline" href="mailto:hello@whiskerfeast.example">hello@whiskerfeast.example</a> · <a className="underline" href="tel:+15550123456">+1 (555) 012-3456</a>
          </p>
          <a className={btn} href="mailto:hello@whiskerfeast.example?subject=Cat%20food%20order">Email your order</a>
        </section>
      </main>

      <footer className="border-t-2 border-teal bg-night px-5 py-6 text-center text-[0.9rem] text-text">
        <p className="my-[0.9rem]">© 2026 Whisker Feast. Food cats love.</p>
      </footer>
    </>
  );
}
