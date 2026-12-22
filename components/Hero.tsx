import Image from 'next/image';
import Button from './Button';
import Film from './Film';

const LINKS = [
  ['What we do', '#services'],
  ['Case studies', '#work'],
  ['Our product', '#product'],
  ['Industries', '#industries'],
];

export function Header() {
  return (
    <header className="nav">
      <a href="#top" aria-label="CloudPro AI home">
        <Image src="/logo.png" alt="CloudPro AI" width={140} height={30} priority />
      </a>
      <nav aria-label="Main">
        {LINKS.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="nav-call" href="#call">
        Book a free call
      </a>
    </header>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>We build the AI your business runs on.</h1>
        <p>AI agents, web and mobile apps, data and cloud. Built by senior engineers who stay until it runs.</p>
        <Button href="#contact" label="Start a project" tone="blue" />
      </div>
      <div className="hero-film">
        <Film
          name="hero"
          label="A cloud opened like a doll's house. Inside, a robot arm builds an app, a support robot answers messages, a person approves a delivery, and two engineers write code together"
          sizes="(max-width: 640px) 126vw, (max-width: 1640px) 100vw, 1640px"
          priority
        />
      </div>
    </section>
  );
}
