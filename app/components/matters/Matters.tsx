import { copyKeys } from './copyKeys';
import { useCallback, useRef } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useTheme } from '@salla.sa/twilight-theme-engine/hooks/useTheme';
import { product, parseNextPageToken } from '@salla.sa/twilight-theme-engine/api/product';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { SallaProductsList, ProductCardSkeleton } from '@salla.sa/twilight-components-react';
import { ProductCard } from '../product';
import { selectedProductIds, safeLink } from './settings';

function useCopy() {
  const { locale, t } = useTranslation();
  const ar = locale !== 'en';
  return { ar, text: (a: string, e: string) => t(`matters.${copyKeys[e]}`, ar ? a : e) };
}
export function MattersNav() {
  const { text } = useCopy();
  return <nav className="matters-nav" aria-label={text('أقسام الاستوديو','Studio sections')}>
    <Link href="/">{text('الرئيسية','Home')}</Link>
    <Link href="/consultation">{text('الاستشارات والتصميم','Consultation & design')}</Link>
    <Link href="/art">{text('اللوحات','Art collection')}</Link>
    <Link href="/workshops">{text('الورش','Workshops')}</Link>
  </nav>;
}
export function MattersHome() {
  const { text } = useCopy();
  return <div className="matters-page">
    <section className="matters-hero">
      <div className="matters-paper">
        <p className="matters-kicker">MATTERS OF DESIGN</p>
        <h1>{text('فنّ يسكن المكان.','Art that inhabits a space.')}</h1>
        <p>{text('رحاب أبو راس — بين اللوحة والمساحة، تبدأ حكاية.','Rehab Aburas — between art and space, a story begins.')}</p>
        <Link className="matters-link" href="/consultation">{text('لنصمّم مساحتك','Let’s design your space')} ↗</Link>
      </div>
      <figure className="matters-hero-art"><img src="/matters/original-horse.jpg" alt={text('صهيل القرمز، لوحة لرحاب أبو راس','Crimson Neigh, an artwork by Rehab Aburas')} width="1024" height="1280" fetchPriority="high" /></figure>
    </section>
    <section className="matters-paths" aria-label={text('اكتشفي عالم رحاب','Discover Rehab’s world')}>
      <Link href="/consultation" className="matters-path"><span>01</span><h2>{text('المساحات','Spaces')}</h2><p>{text('استشارة مدروسة، ومساحة تشبهك.','A considered consultation. A space that feels like you.')}</p><b>{text('اكتشفي التصميم','Discover design')} ↗</b></Link>
      <Link href="/art" className="matters-path"><span>02</span><h2>{text('الفنّ','Art')}</h2><p>{text('أعمال أصلية، لكلّ منها حكاية.','Original works, each with a story.')}</p><b>{text('ادخلي المعرض','Enter the gallery')} ↗</b></Link>
      <Link href="/workshops" className="matters-path"><span>03</span><h2>{text('الورش','Workshops')}</h2><p>{text('مساحة للتجربة والتعبير والاكتشاف.','A place to experiment, express and discover.')}</p><b>{text('اكتشفي الورش','Explore workshops')} ↗</b></Link>
    </section>
  </div>;
}
function Collection({ kind }: { kind: 'art' | 'workshops' }) {
  const { settings } = useTheme();
  const { text } = useCopy();
  const ids = selectedProductIds(settings?.[`matters_${kind}_products`]);
  return <div className={`matters-page matters-${kind}`}>
    <header className="matters-paper matters-title"><p className="matters-kicker">{kind === 'art' ? 'THE COLLECTION' : 'CREATIVE EXPERIENCES'}</p><h1>{kind === 'art' ? text('أعمال تستحق أن تُقتنى.','Works to live with.') : text('للفنّ مساحة. ولكِ تجربة.','A space for art. An experience for you.')}</h1>{kind === 'workshops' && <p>{text('اختاري تجربتك، واكتشفي التفاصيل والمواعيد داخل كل ورشة.','Choose your experience. Find details and dates inside each workshop.')}</p>}</header>
    {ids.length ? <SelectedCollection key={kind + ids.join(',')} ids={ids} art={kind === 'art'} /> : <div className="matters-paper matters-empty"><p>{text('ستظهر التجارب والأعمال المتاحة هنا قريبًا.','Available works and experiences will appear here soon.')}</p><Link className="matters-link" href="/products">{text('تصفّحي المنتجات المتاحة','Browse available products')} ↗</Link></div>}
  </div>;
}
function SelectedCollection({ ids, art }: { ids: number[]; art: boolean }) {
  const { text } = useCopy();
  const next = useRef<string | null>(null);
  const loader = useCallback(async () => {
    const result = await product.list({ source: 'selected', sourceValue: ids, ...parseNextPageToken(next.current) });
    next.current = result.next;
    return result;
  }, [ids]);
  return <SallaProductsList<Product> loader={loader} mode="infinite" itemsClassName={`matters-products ${art ? 'matters-art-products' : ''}`} skeleton={<ProductCardSkeleton />} skeletonType="item" skeletonCount={4} empty={<div className="matters-paper">{text('لا توجد منتجات متاحة الآن.','No products are currently available.')}</div>}>
    {products => products.map(item => <ProductCard key={item.id} product={item} layout="vertical" />)}
  </SallaProductsList>;
}
export function ArtPage() { return <Collection kind="art" />; }
export function WorkshopsPage() { return <Collection kind="workshops" />; }
export function ConsultationPage() {
  const { text } = useCopy();
  const { settings } = useTheme();
  const booking = safeLink(settings?.matters_consultation_url);
  const contact = safeLink(settings?.matters_contact_url, 'https://wa.me/966509929955');
  return <div className="matters-page">
    <section className="matters-consultation">
      <div className="matters-paper"><p className="matters-kicker">SPACES WITH SOUL</p><h1>{text('مساحتك. بطريقتك.','Your space. Your way.')}</h1><p>{text('من الفكرة الأولى إلى تفاصيل المكان؛ نبدأ بفهم احتياجك، ذوقك، وكيف تحبّين أن تعيشي في مساحتك.','From the first idea to the smallest detail, we begin with your needs, your taste and how you want to live in your space.')}</p><Link className="matters-link" href={booking || contact}>{booking ? text('احجزي استشارة','Book a consultation') : text('اطلبي استشارة','Request a consultation')} ↗</Link><p className="matters-caption">{text('تُحدَّد تفاصيل الخدمة والموعد قبل تأكيد الحجز.','Service details and timing are agreed before the booking is confirmed.')}</p></div>
      <img src="/matters/living.webp" alt={text('مساحة معيشة من أعمال رحاب','A living space by Rehab')} width="1000" height="1000" />
    </section>
    <div className="matters-paper matters-process"><h2>{text('نبدأ من هنا','Where we begin')}</h2><ol><li>{text('نسمع فكرتك واحتياج المساحة.','We listen to your vision and the needs of your space.')}</li><li>{text('نحدّد نطاق العمل والاتجاه المناسب.','We define the scope and design direction.')}</li><li>{text('نتّفق على التفاصيل والخطوة التالية.','We agree on the details and next steps.')}</li></ol></div>
  </div>;
}
