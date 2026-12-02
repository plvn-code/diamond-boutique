import Image from "next/image";
import Link from "next/link";
import { C } from "@/content";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { Reels } from "@/components/Reels";
import { ChatIcon } from "@/components/Contact";
import { IconArrow, IconInstagram, IconPhone } from "@/components/Icons";
import { categories, edImg, img, inCat, newIn, toCard } from "@/lib/catalog";
import { langOf, lp, pick, tr } from "@/lib/i18n";
import { chatName, chatUrl, instagramUrl, site } from "@/lib/site";

/** Home — every brand-specific text and photo comes from src/content.ts (C.home). Optional blocks render only if set. */
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langOf((await params).lang);
  const t = (ru: string, kz?: string, ua?: string) => tr(lang, ru, kz, ua);
  const P = (x: Parameters<typeof pick>[1]) => pick(lang, x);
  const L = (p: string) => lp(lang, p);
  const H = C.home;
  const fresh = newIn(lang).map(toCard);
  const rail2 = H.rail2 ? inCat(H.rail2.cat, lang).map(toCard) : [];
  const cats = categories();

  return (
    <>
      <Hero />

      <section className="sec" aria-labelledby="new-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">{P(H.fresh.eyebrow)}</p>
          <h2 id="new-h" className="h-l">
            {P(H.fresh.title)}
          </h2>
          <Link href={L("/catalog?c=new")} className="lux-link">
            {P(H.fresh.link)}
          </Link>
        </header>
        <Rail cards={fresh} label={P(H.fresh.title)} />
      </section>

      {cats.length > 1 && (
        <section className="sec sec-tight" aria-labelledby="cat-h">
          <header className="lux-head wrap" data-reveal>
            <p className="eyebrow">{P(H.cats.eyebrow)}</p>
            <h2 id="cat-h" className="h-l">
              {P(H.cats.title)}
            </h2>
          </header>
          <div className={`tiles tiles-${cats.length} wrap`}>
            {cats.map((c, i) => (
              <Link key={c.id} href={L(`/catalog?c=${c.id}`)} className="tile" data-reveal style={{ "--d": `${(i % 4) * 70}ms` } as React.CSSProperties}>
                <span className="tile-media">
                  <Image src={img(c.cover)} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" className="zoom-img" />
                </span>
                <span className="tile-name">{P(c.name)}</span>
                <span className="tile-dept">{P(c.lead)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {H.edit && (
        <section className="edit" aria-labelledby="edit-h">
          <div className="edit-media">
            <div className="edit-shot">
              <Image src={edImg(H.edit.imgs[0])} alt={P(H.edit.alt)} fill sizes="(max-width: 760px) 100vw, 34vw" className="zoom-img" />
            </div>
            <div className="edit-shot hide-s">
              <Image src={edImg(H.edit.imgs[1])} alt="" fill sizes="25vw" className="zoom-img" />
            </div>
          </div>
          <div className="edit-copy" data-reveal>
            <p className="eyebrow">{P(H.edit.eyebrow)}</p>
            <h2 id="edit-h" className="h-l">
              {P(H.edit.title)}
            </h2>
            <p className="edit-lead">{P(H.edit.lead)}</p>
            <Link href={L(H.edit.href)} className="btn btn-line">
              {P(H.edit.cta)}
            </Link>
          </div>
        </section>
      )}

      {H.rail2 && rail2.length > 0 && (
        <section className="sec" aria-label={P(H.rail2.label)}>
          <Rail cards={rail2} label={P(H.rail2.label)} />
        </section>
      )}

      {H.statement && (
        <section className="statement" aria-label={P(H.statement.eyebrow)}>
          <div className="wrap" data-reveal>
            <p className="eyebrow">{P(H.statement.eyebrow)}</p>
            <p className="statement-h">{P(H.statement.title)}</p>
            {H.statement.sub && <p className="statement-sub">{P(H.statement.sub)}</p>}
            {H.statement.row && (
              <p className="statement-row">
                {H.statement.row.map((f) => (
                  <span key={f.ru}>{P(f)}</span>
                ))}
              </p>
            )}
          </div>
        </section>
      )}

      {H.reels && (
        <section className="sec sec-soft" aria-labelledby="reels-h">
          <header className="lux-head wrap" data-reveal>
            <p className="eyebrow">@{site.instagram}</p>
            <h2 id="reels-h" className="h-l">
              {P(H.reels.title)}
            </h2>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="lux-link">
              {t("Больше в Instagram", "Instagram-да көбірек")}
            </a>
          </header>
          <Reels items={H.reels.items.map((r) => ({ ...r, name: P(r.name) }))} />
        </section>
      )}

      {H.reviews && (
        <section className="sec reviews" aria-labelledby="rev-h">
          <header className="lux-head wrap" data-reveal>
            <p className="eyebrow">{P(H.reviews.eyebrow)}</p>
            <h2 id="rev-h" className="h-l">
              {P(H.reviews.title)}
            </h2>
          </header>
          <div className="rev-grid wrap">
            {H.reviews.items.map((r, i) => (
              <figure key={i} className="rev" data-reveal style={{ "--d": `${(i % 4) * 80}ms` } as React.CSSProperties}>
                <blockquote lang={r.lang}>«{r.text}»</blockquote>
                <figcaption>{P(H.reviews!.sign)}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="shop" aria-labelledby="shop-h">
        <div className="shop-media">
          <Image src={edImg(H.shop.img)} alt={P(H.shop.alt)} fill sizes="(max-width: 760px) 100vw, 50vw" className="zoom-img" />
        </div>
        <div className="shop-copy" data-reveal>
          <p className="eyebrow">{P(H.shop.eyebrow)}</p>
          <h2 id="shop-h" className="h-l">
            {P(H.shop.title)}
          </h2>
          <dl className="shop-facts">
            {H.shop.facts.map((f) => (
              <div key={f.dt.ru}>
                <dt>{P(f.dt)}</dt>
                <dd>
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noopener noreferrer">
                      {P(f.dd)}
                    </a>
                  ) : (
                    P(f.dd)
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="shop-ctas">
            <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <ChatIcon /> {t(`Написать в ${chatName}`, `${chatName} арқылы жазу`, `Написати в ${chatName}`)}
            </a>
            {site.phone ? (
              <a href={site.phoneHref} className="btn btn-line">
                <IconPhone /> {t("Позвонить", "Қоңырау шалу")}
              </a>
            ) : (
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                <IconInstagram /> Instagram
              </a>
            )}
          </div>
          {H.shop.link && (
            <Link href={L(H.shop.link.href)} className="lux-link">
              {P(H.shop.link.label)} <IconArrow />
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
