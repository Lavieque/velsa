import type { Content } from "@/lib/content";

/**
 * The direct ways of reaching me — the address, the phone, WhatsApp and
 * the social accounts — for whoever would rather not use the form.
 *
 * It is its own component because two places stand it next to the form:
 * the contact page, and the closing band of the home page. Both should say
 * the same thing in the same order, and a number changed in one should not
 * be left stale in the other.
 */
export function ContactDetails({
  email,
  phone,
  phoneNote,
  socials,
}: {
  email: string;
  phone: { display: string; tel: string; whatsapp: string };
  /** Clarifies the cost of calling the number, shown next to it. */
  phoneNote: Content["contact"]["phoneNote"];
  socials: { label: string; href: string }[];
}) {
  return (
    <div>
      <a
        href={`mailto:${email}`}
        className="underline-draw inline-block font-display text-2xl text-amber-soft sm:text-3xl"
      >
        {email}
      </a>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-parchment">
        <a href={`tel:${phone.tel}`} className="underline-draw tnum">
          {phone.display}
        </a>
        <span className="label -ml-3 text-parchment-dim">{phoneNote}</span>
        <a
          href={phone.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-draw"
        >
          WhatsApp
        </a>
      </div>

      <div className="mt-10 flex gap-6">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-draw text-sm text-parchment-dim hover:text-parchment"
          >
            {social.label}
          </a>
        ))}
      </div>
    </div>
  );
}
