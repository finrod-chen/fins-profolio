import { projects } from "@/data/projects";
import { Seo } from "@/components/Seo";
import { SITE_URL } from "@/lib/site";
import { posts } from "@/data/blog";
import { CtaLink } from "@/components/CtaLink";
import { ProcessSteps } from "@/components/ProcessSteps";
import { WorksIndex } from "@/components/WorksIndex";
import { Reveal } from "@/components/Reveal";
import { ScrambleText } from "@/components/ScrambleText";
import { StackTicker } from "@/components/StackTicker";
import { AnimatedCounter } from "@/components/arc/animated-counter/animated-counter";
import styles from "./HomePage.module.css";

const stats = [
  { label: "In biotech", zh: "生醫年資", value: 14, unit: "年", note: "從製程工程師到研發主任", tone: "ok" },
  { label: "Side projects", zh: "作品數", value: projects.length, unit: "個", note: "網站、雲端、3D 列印、Arduino", tone: "accent" },
  { label: "3D printers", zh: "印表機", value: 3, unit: "台", note: "Bambu、Ender，以及一台自己改的", tone: "plain" },
  { label: "Posts", zh: "文章", value: posts.length, unit: "篇", note: "從 2013 累積到現在", tone: "info" },
];

/** The work the board puts up front, with its live counts. */
const featured = projects.find((p) => p.id === "it-threats");
const threats = __IT_THREATS_STATS__;

/** "資料更新至 2026 年 12 月 12 日", put together by hand so Node and the browser agree. */
function asOf(updated: string | null | undefined): string | null {
  const [y, m, d] = updated?.split("-").map(Number) ?? [];
  return y ? `資料更新至 ${y} 年 ${m} 月 ${d} 日` : null;
}
const threatsAsOf = asOf(threats?.updated);

export function HomePage() {
  const liveCount = projects.filter((p) => p.status === "live").length;

  return (
    <>
      <Seo
        title="Finrod Chen · 個人作品集"
        description="Finrod Chen 的個人作品集。白天在生醫產業做細胞治療，晚上寫 side project：網站、雲端、3D 列印、Arduino。"
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Finrod Chen",
          url: `${SITE_URL}/`,
          sameAs: [
            "https://x.com/finrodchen",
            "https://github.com/finrod-chen",
            "https://linkedin.com/in/finrodchen",
            "https://finrod.gumroad.com",
            "https://n8n.io/creators/finrod/",
          ],
        }}
      />

      <section className={`page ${styles.hero}`}>
        <p className="label">個人作品集 // Finrod Chen · Taiwan</p>
        <h1 className={styles.heroTitle}>
          <span className={styles.heroDay}>
            <ScrambleText lines={["白天做細胞治療，"]} />
          </span>
          <span className={styles.heroNight}>
            <ScrambleText lines={["晚上寫 side project。"]} />
          </span>
        </h1>
        <p className={styles.heroLede}>
          我是 Finrod Chen，在生醫產業做細胞治療的研發主任。工作之餘寫網站、玩雲端、3D 列印和
          Arduino，這裡收的是那些做到一個說得上來的階段的東西。
        </p>
        <div className={styles.actions}>
          <CtaLink href="#works" kind="primary">
            看作品 Works
          </CtaLink>
          <CtaLink href="mailto:me@finrod.xyz">來信聊聊</CtaLink>
        </div>
      </section>

      <div className="page">
        <Reveal>
          <section className={styles.board} aria-labelledby="board-heading">
            <div className={styles.boardHead}>
              <h2 id="board-heading" className={styles.boardTitle}>
                作品管制盤
              </h2>
              <p className={`mono ${styles.boardUnit}`}>
                {projects.length} works · {liveCount} live
              </p>
              <p className={`mono ${styles.boardBuild}`}>
                每日 08:00 自動建置 <span className={styles.blink} aria-hidden="true">■</span>
              </p>
            </div>
            <dl className={styles.stats}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.stat} data-tone={stat.tone}>
                  <dt className={styles.statLabel}>
                    <span>{stat.label}</span>
                    <span className={styles.statZh}>{stat.zh}</span>
                  </dt>
                  <dd className={styles.statValue}>
                    <AnimatedCounter value={stat.value} animateOnView />
                    <span className={styles.statUnit}>{stat.unit}</span>
                  </dd>
                  <dd className={`mono ${styles.statNote}`}>{stat.note}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>
      </div>

      <Reveal className={styles.ticker}>
        <StackTicker />
      </Reveal>

      {featured && (
        <div className="page">
          <Reveal>
            <section className={styles.featured} aria-labelledby="featured-heading">
              <div className="hazard" aria-hidden="true" />
              <div className={styles.featuredBody}>
                <div className={styles.featuredText}>
                  <p className={styles.featuredTags}>
                    <span className={styles.alertTag}>重點監測 Featured</span>
                    <span className={`mono ${styles.liveTag}`}>
                      ● {featured.status === "live" ? "LIVE" : "DRAFT"} · {featured.year} · {featured.category}
                    </span>
                  </p>
                  <h2 id="featured-heading" className={styles.featuredTitle}>
                    {featured.title}
                  </h2>
                  <p className={styles.featuredTagline}>{featured.tagline}</p>
                  <div className={styles.actions}>
                    <CtaLink href={`/work/${featured.id}`}>看作品</CtaLink>
                    {featured.url && <CtaLink href={featured.url}>前往網站 ↗</CtaLink>}
                  </div>
                </div>
                <div className={styles.readouts}>
                  {threats ? (
                    <>
                      <div className={styles.readout}>
                        <p className={styles.readoutLabel}>Incidents 收錄</p>
                        <p className={styles.readoutValue} data-tone="alert">
                          {threats.incidents}
                          <span className={styles.statUnit}>筆</span>
                        </p>
                      </div>
                      <div className={styles.readout}>
                        <p className={styles.readoutLabel}>Companies 公司</p>
                        <p className={styles.readoutValue}>
                          {threats.companies}
                          <span className={styles.statUnit}>家</span>
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className={`${styles.readout} ${styles.readoutWide}`}>
                      <p className={styles.readoutLabel}>Status 狀態</p>
                      <p className={styles.readoutText}>持續收錄中</p>
                    </div>
                  )}
                  <p className={`mono ${styles.readoutNote}`}>
                    {threatsAsOf ?? "數字跟著每天 08:00 的部署更新"}
                  </p>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      )}

      <div className="page band-tight" id="works">
        <Reveal>
          <WorksIndex projects={projects} />
        </Reveal>
      </div>

      <div className="page band">
        <Reveal>
          <ProcessSteps />
        </Reveal>
      </div>

      <div className="page band">
        <section className={styles.contact} aria-labelledby="contact-heading">
          <div className={styles.contactText}>
            <h2 id="contact-heading" className={styles.contactTitle}>
              <span className={styles.contactZh}>
                <ScrambleText lines={["想聊些什麼？"]} onView />
              </span>
              <span className={styles.contactEn}>Incoming signal</span>
            </h2>
            <p className={styles.contactLede}>
              技術的、做東西的、細胞治療的，或純粹好奇的，寫信給我就好。通常 1 到 2 個工作天內回信。
            </p>
          </div>
          <div className={styles.actions}>
            <a className={styles.alarmButton} href="mailto:me@finrod.xyz">
              寄信到 me@finrod.xyz
            </a>
            <CtaLink href="/blog">先看看文章</CtaLink>
          </div>
        </section>
      </div>
    </>
  );
}
