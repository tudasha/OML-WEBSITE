import { ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEmbedConsent } from "@/lib/consent";
import { COOKIE_POLICY_PATH, type EmbedService } from "@/lib/consent/constants";

// Embed de la terți (YouTube / Instagram / Spotify) care NU se încarcă înainte de acord.
// Până la acord se afișează un înlocuitor cu explicație + buton de acceptare pentru acel
// serviciu + link direct către conținut (accesul la informație nu depinde de cookie-uri).
//
// Exemplu:
//   <ConsentEmbed service="youtube" title="OML V — aftermovie"
//     src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
//     externalUrl="https://www.youtube.com/watch?v=VIDEO_ID" />
//
// Pentru YouTube folosește domeniul youtube-nocookie.com. Orice serviciu nou adăugat aici
// trebuie trecut și în categoria „marketing” (src/lib/consent) + crescut CONSENT_REVISION.

const SERVICE_INFO: Record<EmbedService, { name: string; owner: string; noun: string; aspect: string }> = {
  youtube: { name: "YouTube", owner: "Google", noun: "videoclipul", aspect: "aspect-video" },
  instagram: { name: "Instagram", owner: "Meta", noun: "postarea", aspect: "aspect-[4/5]" },
  spotify: { name: "Spotify", owner: "Spotify", noun: "playerul", aspect: "aspect-[16/7]" },
};

interface ConsentEmbedProps {
  service: EmbedService;
  /** URL-ul iframe-ului (pentru YouTube: https://www.youtube-nocookie.com/embed/...). */
  src: string;
  /** Titlu accesibil pentru iframe și înlocuitor. */
  title: string;
  /** Link direct la conținut, afișat în înlocuitor. */
  externalUrl: string;
  className?: string;
}

const ConsentEmbed = ({ service, src, title, externalUrl, className }: ConsentEmbedProps) => {
  const { accepted, accept } = useEmbedConsent(service);
  const info = SERVICE_INFO[service];

  if (accepted) {
    return (
      <div className={cn("relative w-full overflow-hidden rounded-2xl shadow-lg", info.aspect, className)}>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center gap-4 rounded-2xl bg-white/95 p-6 text-center shadow-lg",
        info.aspect,
        className,
      )}
      role="region"
      aria-label={`${title} — conținut ${info.name} blocat până la acord`}
    >
      <ShieldCheck className="h-8 w-8 text-primary" aria-hidden="true" />
      <div className="max-w-md space-y-2">
        <p className="font-display font-semibold">{title}</p>
        <p className="text-sm text-muted-foreground">
          Acest conținut e găzduit de {info.name} ({info.owner}), care poate seta cookie-uri de marketing. Îl
          încărcăm doar cu acordul tău.{" "}
          <a href={COOKIE_POLICY_PATH} className="underline underline-offset-2 hover:text-primary">
            Politica de cookies
          </a>
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={accept} className="font-semibold text-foreground">
          Accept și încarc {info.noun}
        </Button>
        <Button asChild variant="outline">
          <a href={externalUrl} target="_blank" rel="noopener noreferrer">
            Deschide pe {info.name} <ExternalLink className="ml-1 h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  );
};

export default ConsentEmbed;
