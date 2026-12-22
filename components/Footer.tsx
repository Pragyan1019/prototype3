import Image from 'next/image';
import Button from './Button';
import Film from './Film';
import Icon, { type IconName } from './Icon';
import RiseHeading from './RiseHeading';
import { footer } from '@/content/site';
import { site } from '@/lib/site';

type Link = { label: string; href: string };

const [linkedin, youtube] = site.profiles;
const social: (Link & { icon: IconName })[] = [
  { label: 'LinkedIn', href: linkedin, icon: 'linkedin' },
  { label: 'YouTube', href: youtube, icon: 'youtube' },
  { label: 'Email us', href: `mailto:${site.email}`, icon: 'mail' },
];

function Column({ title, links }: { title: string; links: Link[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="ft" id="contact">
      <div className="ft-s" id="call">
        <RiseHeading>Bring us your hardest problem.</RiseHeading>
        <div className="ft-b">
          <Button href={`mailto:${site.email}`} label="Start a project" tone="white" />
          <Button href="#services" label="See what we build" tone="line" />
        </div>
        <div className="ft-v">
          <Film name="footer" label="The CloudPro AI team and a robot wave from the clouds as paper planes fly past" sizes="max(100vw, 1180px)" />
        </div>
      </div>
      <div className="wrap ft-f">
        <div className="ft-l">
          <a href="#top" aria-label="CloudPro AI home">
            <Image src="/logo.png" alt="CloudPro AI" width={140} height={30} />
          </a>
          <address>
            <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
        </div>
        <div className="ft-g">
          <div className="ft-two">
            <Column title="Company" links={footer.company.map((l) => ({ ...l, href: l.href === '#what' ? '#services' : l.href }))} />
            <Column title="Resources" links={footer.resources} />
          </div>
          <Column title="Services" links={footer.services.map((label) => ({ label, href: '#services' }))} />
          <div id="industries">
            <h3>Industries</h3>
            <ul>
              {footer.industries.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Offices</h3>
            <ul>
              {footer.offices.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Connect with us</h3>
            <ul>
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href}>
                    <Icon name={s.icon} size={16} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="ft-e">
          <p>
            Partners{' '}
            {footer.partners.map((name) => (
              <b key={name}>{name}</b>
            ))}
          </p>
          <p>© 2026 CloudPro AI. 250+ engineers in four time zones.</p>
          <p>
            <a href="#">Privacy policy</a>
            <a href="#">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
