import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/portfolio/BrandIcons";
import CopyEmailButton from "@/components/portfolio/CopyEmailButton";
import MapEmbed from "@/components/portfolio/MapEmbed";
import SectionHeading from "@/components/portfolio/SectionHeading";
import { profile, type SocialPlatform } from "@/data/portfolio";
import { cn } from "@/lib/utils";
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
  className?: string;
};

const ContactLink = ({
  href,
  icon: Icon,
  label,
  value,
  external = false,
  className,
}: ContactLinkProps) => {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group flex min-w-0 items-center gap-3 rounded-2xl border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-safe:hover:-translate-y-0.5",
        className,
      )}>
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
        <span className="block text-sm font-medium break-words text-foreground">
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
  const firstName = profile.name.split(/\s+/)[0];
  const whatsappMessage = encodeURIComponent(
    `Hi ${firstName}, I found your portfolio and would like to get in touch.`,
  );
  const whatsappUrl = `https://wa.me/${profile.whatsapp.number}?text=${whatsappMessage}`;
  const mapQuery = encodeURIComponent(profile.mapLocation);
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&z=15&output=embed`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          id="contact-heading"
          index="03 / Say Hello"
          title="Contact"
          description="Have a project in mind or just want to say hi? Reach out through any of the links below."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-5">
          <div className="flex min-w-0 flex-col gap-6 sm:gap-8 lg:col-span-2">
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-muted-foreground">
                Direct contact
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3">
                <div className="flex min-w-0 items-stretch gap-2">
                  <ContactLink
                    href={`mailto:${profile.email}`}
                    icon={MailIcon}
                    label="Email"
                    value={profile.email}
                    className="min-w-0 flex-1"
                  />
                  <CopyEmailButton email={profile.email} />
                </div>
                <ContactLink
                  href={whatsappUrl}
                  icon={WhatsAppIcon}
                  label="WhatsApp"
                  value={profile.whatsapp.display}
                  external
                />
              </div>
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-medium text-muted-foreground">
                Find me online
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.platform];

                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-safe:hover:-translate-y-0.5 sm:w-auto sm:justify-start">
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

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-3">
            <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MapPinIcon
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {profile.location}
            </h3>
            <div className="relative min-h-72 flex-1 overflow-hidden rounded-2xl border bg-muted shadow-sm sm:min-h-80">
              <MapEmbed
                src={mapEmbedUrl}
                title={`Map of ${profile.location}`}
                location={profile.location}
                mapsUrl={mapsUrl}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
