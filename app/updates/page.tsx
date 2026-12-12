import { connection } from "next/server";
import { Container } from "@/components/ui/container";
import { routeMetadata } from "@/lib/route-metadata";
import { getSignalFeed } from "@/lib/signal/feeds";
import { SignalBoard } from "./signal-board";
import "./updates.css";

const description = "A curated stream of AI, developer tools, frameworks, and automation updates.";

export const metadata = routeMetadata({ path: "/updates", title: "The Signal", description });

const updateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC",
});

export default async function UpdatesPage() {
  await connection();
  const { articles, unavailable, updatedAt } = await getSignalFeed();
  return (
    <section className="site-section signal-section" aria-labelledby="signal-title">
      <Container>
        <header className="signal-intro" data-reveal>
          <div>
            <p className="eyebrow signal-eyebrow">The Signal</p>
            <h1 className="display-heading" id="signal-title">Ideas worth <span className="heading-accent">watching.</span></h1>
          </div>
          <p className="section-intro">{description}</p>
        </header>
        {articles.length ? (
          <>
            <div className="signal-feed-meta">
              {unavailable.length > 0 && <p>Updates from {unavailable.join(", ")} are temporarily unavailable.</p>}
              {updatedAt && (
                <p className="fine-print signal-updated">
                  Last updated <time dateTime={updatedAt}>{updateFormat.format(new Date(updatedAt))} UTC</time>
                </p>
              )}
            </div>
            <SignalBoard articles={articles} />
          </>
        ) : (
          <section className="signal-empty" aria-labelledby="signal-unavailable">
            <h2 id="signal-unavailable">The feed is temporarily unavailable.</h2>
            <p>Check back later for updates from the publishers.</p>
          </section>
        )}
      </Container>
    </section>
  );
}
