import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/portfolio/BrandIcons";
import SectionHeading from "@/components/portfolio/SectionHeading";
import { profile, type SocialPlatform } from "@/data/portfolio";
import { ArrowUpRightIcon, MailIcon, MapPinIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const socialIcons: Record<SocialPlatform, IconComponent> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

type ContactLinkProps = {
  href: string;
  icon: IconComponent;
  label: string;
  value: string;
  external?: boolean;
};

const ContactLink = ({
  href,
  icon: Icon,
  label,
  value,
  external = false,
}: ContactLinkProps) => {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon
          className="size-5"
          aria-hidden="true"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-foreground">
          {value}
        </span>
        {external && <span className="sr-only"> (opens in new tab)</span>}
      </span>
      <ArrowUpRightIcon
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </a>
  );
};

const ContactSection = () => {
  const whatsappUrl = `https://wa.me/${profile.whatsapp.number}`;
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(profile.mapLocation)}&z=15&output=embed`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          id="contact-heading"
          index="03 / Say Hello"
          title="Contact"
          description="Have a project in mind or just want to say hi? Reach out through any of the links below."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Direct contact
              </h3>
              <div className="mt-3 grid gap-3">
                <ContactLink
                  href={`mailto:${profile.email}`}
                  icon={MailIcon}
                  label="Email"
                  value={profile.email}
                />
                <ContactLink
                  href={whatsappUrl}
                  icon={WhatsAppIcon}
                  label="WhatsApp"
                  value={profile.whatsapp.display}
                  external
                />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Find me online
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.platform];

                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                      <Icon
                        className="size-4"
                        aria-hidden="true"
                      />
                      {social.label}
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MapPinIcon
                className="size-4 text-primary"
                aria-hidden="true"
              />
              {profile.location}
            </h3>
            <div className="relative min-h-80 flex-1 overflow-hidden rounded-2xl border bg-muted shadow-sm">
              <iframe
                src={mapUrl}
                title={`Map of ${profile.location}`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 dark:brightness-90 dark:hue-rotate-180 dark:invert"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
