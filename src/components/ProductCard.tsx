import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { price } from '@/lib/format';
import { productImg } from '@/lib/images';
import { useCart } from '@/context/CartContext';
import TiltCard from './TiltCard';
import Placeholder from './Placeholder';
import { IconArrow, IconBolt, IconPlus } from './icons';

const tintGlow: Record<Product['tint'], string> = {
  lume: 'rgba(155,255,91,0.22)',
  cryo: 'rgba(54,230,255,0.22)',
  plasma: 'rgba(201,166,255,0.22)',
};

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add } = useCart();
  const url = productImg(product.slug);

  return (
    <TiltCard className="group h-full" max={9}>
      <Link
        to={`/product/${product.slug}`}
        className="edge-glow card-surface relative flex h-full flex-col overflow-hidden rounded-[1.4rem]"
      >
        {/* image stage */}
        <div className="relative aspect-square overflow-hidden">
          <div
            className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(70% 60% at 50% 38%, ${
                tintGlow[product.tint]
              }, transparent 72%)`,
            }}
          />
          <div className="absolute inset-0 grid-bg opacity-30" />
          {url ? (
            <img
              src={url}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain p-7 transition-transform duration-[700ms] ease-smooth group-hover:scale-110 group-hover:-rotate-2"
            />
          ) : (
            <Placeholder label={product.name} />
          )}

          {/* badges */}
          <div className="absolute left-4 top-4 flex flex-col gap-2">
            {product.hot && (
              <span className="inline-flex items-center gap-1 rounded-full bg-lume px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-wider text-bg">
                <IconBolt className="h-3 w-3" /> Hot
              </span>
            )}
          </div>
          <span className="absolute right-4 top-4 chip">{product.badge}</span>

          {/* index marker */}
          <span className="absolute bottom-4 left-4 font-mono text-[0.62rem] tracking-widest text-muted">
            {String(index + 1).padStart(2, '0')} / ALLUVI
          </span>
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col gap-3 border-t border-line p-5">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-cryo">
            {product.category}
          </span>
          <h3 className="font-display text-lg leading-tight">
            {product.name}{' '}
            <span className="text-muted">{product.badge}</span>
          </h3>
          <p className="line-clamp-2 text-[0.84rem] leading-relaxed text-muted">
            {product.blurb}
          </p>

          <div className="mt-auto flex items-center justify-between pt-3">
            <div>
              <span className="block font-mono text-[0.58rem] uppercase tracking-widest text-muted">
                Research price
              </span>
              <span className="font-display text-base text-lume">
                {price(product.price)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  add(product);
                }}
                aria-label={`Add ${product.name} to cart`}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-all duration-300 hover:border-lume hover:bg-lume hover:text-bg"
              >
                <IconPlus className="h-4 w-4" />
              </button>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-muted transition-all duration-300 group-hover:bg-lume group-hover:text-bg">
                <IconArrow className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
