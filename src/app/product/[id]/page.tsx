"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cart";
import ProductCard from "@/components/ProductCard";
import { Heart, ShoppingBag, ChevronLeft, Droplets } from "lucide-react";

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  const [selectedVolume, setSelectedVolume] = useState<5 | 10>(5);
  const [activeImage, setActiveImage] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const toggleFavorite = useCartStore((s) => s.toggleFavorite);
  const favorites = useCartStore((s) => s.favorites);
  const setCartOpen = useCartStore((s) => s.setCartOpen);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-warm-gray mb-4">Аромат не найден</p>
        <Link href="/catalog" className="text-gold-dark hover:text-gold underline">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(product.id);
  const price = selectedVolume === 5 ? product.price5ml : product.price10ml;

  const images = [
    { src: product.image, alt: `${product.name} — флакон` },
    { src: product.atmosphereImage, alt: `${product.name} — атмосфера` },
    {
      src: "https://images.unsplash.com/photo-1595425959667-0f5b1dbcaaad?w=600&h=800&fit=crop",
      alt: "Атомайзер 5/10 мл",
    },
  ];

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      volume: selectedVolume,
      price,
      image: product.image,
    });
    setCartOpen(true);
  };

  const relatedProducts = products
    .filter(
      (p) => p.id !== product.id && p.mood.some((m) => product.mood.includes(m))
    )
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-12">
      <Link
        href="/catalog"
        className="inline-flex items-center gap-1 text-sm text-warm-gray hover:text-charcoal mb-6"
      >
        <ChevronLeft size={16} />
        Каталог
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Images */}
        <div>
          <div className="relative aspect-[3/4] bg-cream overflow-hidden mb-3">
            <Image
              src={images[activeImage].src}
              alt={images[activeImage].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-square bg-cream overflow-hidden border-2 ${
                  activeImage === i ? "border-gold" : "border-transparent"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 33vw, 16vw"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:py-4">
          <p className="text-xs text-warm-gray uppercase tracking-[0.2em] mb-2">
            {product.brand}
          </p>
          <h1 className="text-3xl sm:text-4xl font-light mb-2">
            {product.name}
          </h1>
          <p className="text-sm text-warm-gray mb-6">{product.type}</p>

          <p className="text-base leading-relaxed text-charcoal/80 mb-8">
            {product.description}
          </p>

          {/* Notes */}
          <div className="bg-cream/50 border border-cream-dark/30 p-6 mb-8">
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4 flex items-center gap-2">
              <Droplets size={16} className="text-gold" />
              Пирамида аромата
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">
                  Верхние ноты
                </p>
                <p className="text-sm">{product.topNotes.join(" · ")}</p>
              </div>
              <div>
                <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">
                  Сердце аромата
                </p>
                <p className="text-sm">{product.heartNotes.join(" · ")}</p>
              </div>
              <div>
                <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">
                  База
                </p>
                <p className="text-sm">{product.baseNotes.join(" · ")}</p>
              </div>
            </div>
          </div>

          {/* Volume */}
          <div className="mb-6">
            <p className="text-sm font-medium tracking-wider uppercase mb-3">
              Объём
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedVolume(5)}
                className={`px-6 py-3 border text-sm tracking-wider ${
                  selectedVolume === 5
                    ? "border-gold bg-gold text-white"
                    : "border-cream-dark hover:border-gold"
                }`}
              >
                5 мл — {product.price5ml.toLocaleString("ru-RU")} ₽
              </button>
              <button
                onClick={() => setSelectedVolume(10)}
                className={`px-6 py-3 border text-sm tracking-wider ${
                  selectedVolume === 10
                    ? "border-gold bg-gold text-white"
                    : "border-cream-dark hover:border-gold"
                }`}
              >
                10 мл — {product.price10ml.toLocaleString("ru-RU")} ₽
              </button>
            </div>
          </div>

          {/* Price & actions */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-light">
              {price.toLocaleString("ru-RU")} ₽
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 bg-charcoal text-white py-3.5 text-sm tracking-wider uppercase hover:bg-gold transition-colors"
            >
              <ShoppingBag size={18} />
              Добавить в корзину
            </button>
            <button
              onClick={() => toggleFavorite(product.id)}
              className={`w-14 h-14 border flex items-center justify-center ${
                isFavorite
                  ? "border-red-300 bg-red-50"
                  : "border-cream-dark hover:border-gold"
              }`}
              aria-label={isFavorite ? "Убрать из избранного" : "В избранное"}
            >
              <Heart
                size={20}
                className={
                  isFavorite ? "fill-red-500 text-red-500" : "text-charcoal"
                }
              />
            </button>
          </div>

          {/* Mood tags */}
          <div className="flex gap-2 mt-6">
            {product.mood.map((m) => (
              <Link
                key={m}
                href={`/catalog?mood=${m}`}
                className="text-xs px-3 py-1.5 border border-cream-dark hover:border-gold rounded-full transition-colors"
              >
                {m}
              </Link>
            ))}
            <span className="text-xs px-3 py-1.5 border border-cream-dark rounded-full">
              {product.gender}
            </span>
          </div>
        </div>
      </div>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 lg:mt-24">
          <h2 className="text-2xl font-light tracking-wide mb-8">
            Похожие ароматы
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
