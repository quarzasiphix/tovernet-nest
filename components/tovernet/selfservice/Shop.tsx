'use client';

// Packages, plans and add-ons from the catalogue, then the self-service checkout, on an industry page
// or /cennik/ (ksiegai docs/plans/tovernet/32-self-service-purchase.md § 4.2, § 4.6). Same components
// as the personal offer (studio/offer/*, studio/Checkout); prices from tovernetCatalog.list only.
// Buying never requires the inquiry form, and asking never requires buying.

import { useEffect, useMemo, useState } from 'react';
import { defaultCart, type Cart } from '@/lib/tovernet/funnel';
import { track } from '@/lib/tovernet/analytics';
import { catalogDemo, fetchCatalog, SELF_SERVICE_SITE, type Catalog, type EntryPoint } from '@/lib/tovernet/selfService';
import Packages from '../studio/offer/Packages';
import Plans from '../studio/offer/Plans';
import Extras from '../studio/offer/Extras';
import Summary from '../studio/offer/Summary';
import { studioFonts } from '../studio/fonts';
import s from '../studio/studio.module.css';
import o from '../studio/offer/offer.module.css';
import x from './shop.module.css';
import SelfServiceCheckout from './SelfServiceCheckout';

export type Sample = { display_name: string; legal_name: string; city: string };

export default function Shop({ variant, entryPoint, sample, inquiryHref = '#zapytanie', heading }: {
  variant: string; entryPoint: EntryPoint; sample: Sample; inquiryHref?: string; heading?: string;
}) {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [failed, setFailed] = useState(false);
  const [cart, setCart] = useState<Cart | null>(null);
  const [step, setStep] = useState<'pick' | 'checkout'>('pick');

  useEffect(() => {
    let live = true;
    setCatalog(null); setCart(null); setStep('pick'); setFailed(false);
    fetchCatalog(variant)
      .then((c) => { if (!live) return; setCatalog(c); setCart(defaultCart(catalogDemo(c, null, sample))); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [variant]); // eslint-disable-line react-hooks/exhaustive-deps

  const demo = useMemo(() => (catalog ? catalogDemo(catalog, null, sample) : null), [catalog, sample]);
  const canBuy = SELF_SERVICE_SITE && Boolean(catalog?.selfService);
  const t = (event: string, props: Record<string, unknown> = {}) => track(event, { entry_point: entryPoint, ...props });

  const goCheckout = (placement: string) => {
    if (!cart) return;
    t('checkout_started', { placement, package: cart.pkg, plan: cart.plan });
    setStep('checkout');
    requestAnimationFrame(() => document.getElementById('cennik')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  let body;
  if (failed) {
    body = <p className={x.loading}>Cennik chwilowo się nie wczytał. <a href={inquiryHref}>Zapytaj o wycenę</a>, odpowiemy z ceną.</p>;
  } else if (!catalog || !demo || !cart) {
    body = <p className={x.loading} role="status"><span className={s.spin} aria-hidden="true" />Wczytujemy cennik…</p>;
  } else if (step === 'checkout') {
    body = <SelfServiceCheckout catalog={catalog} cart={cart} entryPoint={entryPoint} sample={sample} onChange={() => setStep('pick')} />;
  } else {
    const packages = demo.packages.filter((p) => p.kind === 'package');
    const plans = demo.packages.filter((p) => p.kind === 'recurring');
    const addons = demo.packages.filter((p) => p.kind === 'addon');
    const pkg = packages.find((p) => p.key === cart.pkg);
    const exempt = demo.packages.every((p) => p.vat_exempt);
    body = (
      <div className={x.grid}>
        <div>
          <h3 className={s.h3}>Zakres strony</h3>
          <Packages demo={demo} packages={packages} addons={addons} selected={cart.pkg} journey="new" track={t}
                    onSelect={(key) => { setCart({ ...cart, pkg: key }); t('package_selected', { package: key }); }} />
          <h3 className={s.h3}>Plan miesięczny, od publikacji strony</h3>
          <Plans plans={plans} pkgKey={cart.pkg} pkgName={pkg?.name.replace(/^Strona /, '') ?? ''} selected={cart.plan} track={t}
                 onSelect={(key) => { setCart({ ...cart, plan: key }); t('plan_selected', { plan: key }); }} />
          {addons.length > 0 && (
            <>
              <h3 className={s.h3}>Dodatki (opcjonalnie)</h3>
              <Extras addons={addons} cart={cart} setCart={setCart} track={t}
                      onAsk={() => { window.location.hash = inquiryHref.replace(/^#/, ''); }} />
            </>
          )}
        </div>
        <aside className={x.side}>
          {canBuy ? (
            <Summary demo={demo} cart={cart} journey="new" exempt={exempt} onOrder={() => goCheckout('shop_summary')} />
          ) : (
            <div className={o.sum}>
              <p className={s.kicker}>Twój wybór</p>
              <p className={s.small}>Zamówienie online uruchamiamy wkrótce. Wyślij zapytanie z wybranym pakietem, odpowiemy w dniu roboczym.</p>
              <a className={`${s.cta} ${s.payReady}`} href={inquiryHref} onClick={() => t('cta_clicked', { placement: 'shop_inquiry' })}>Zapytaj o wycenę</a>
            </div>
          )}
          <p className={x.alt}>
            <span>Wolisz porozmawiać?</span>
            <a href={inquiryHref} onClick={() => t('cta_clicked', { placement: 'shop_ask' })}>Zapytaj o wycenę</a>
          </p>
        </aside>
      </div>
    );
  }

  return (
    <section id="cennik" aria-labelledby="cennik-h" lang="pl" className={`${studioFonts} ${s.root} ${x.embed}`}>
      <div className={x.inner}>
        <div className={x.head}>
          <p className={s.kicker}>Cennik</p>
          <h2 id="cennik-h" className={s.h2}>{heading ?? 'Wybierz pakiet i zamów stronę online'}</h2>
          <p className={s.sub}>
            {catalog?.instalments?.length ? 'Za wykonanie płacisz raz albo w ratach bez odsetek. ' : 'Za wykonanie płacisz raz. '}
            Plan miesięczny zaczyna się dopiero od publikacji strony.{canBuy ? ' Bez zakładania konta: wystarczy NIP i e-mail.' : ''}
          </p>
        </div>
        {body}
      </div>
    </section>
  );
}
