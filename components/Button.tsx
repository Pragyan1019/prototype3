import Icon from './Icon';

/** The label and arrow roll over to a fresh copy on hover. */
export default function Button({ href, label, tone }: { href: string; label: string; tone: 'blue' | 'white' | 'line' }) {
  return (
    <a className={`btn btn-${tone}`} href={href}>
      <span className="btn-t">
        <i>{label}</i>
        <i aria-hidden="true">{label}</i>
      </span>
      <span className="btn-a">
        <i>
          <Icon name="arrowUpRightThin" stroke={1.7} />
        </i>
        <i>
          <Icon name="arrowUpRightThin" stroke={1.7} />
        </i>
      </span>
    </a>
  );
}
