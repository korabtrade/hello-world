"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleFavorite = useCartStore((s) => s.toggleFavorite);
  const favorites = useCartStore((s) => s.favorites);
  const isFavorite = favorites.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      volume: 5,
      price: product.price5ml,
      image: product.image,
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <Link
      href={`/product/${product.id}`}
      className="group block"
    >
      <div className="relative aspect-[3/4] bg-cream overflow-hidden mb-3">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-gold text-white text-[10px] tracking-wider uppercase px-2.5 py-1">
            Новинка
          </span>
        )}
        {product.isHit && (
          <span className="absolute top-3 right-12 bg-charcoal text-white text-[10px] tracking-wider uppercase px-2.5 py-1">
            Хит
          </span>
        )}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
          aria-label={isFavorite ? "Убрать из избранного" : "В избранное"}
        >
          <Heart
            size={16}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-charcoal"
            }
          />
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleAddToCart}
            className="w-full bg-white text-charcoal py-2.5 text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-gold hover:text-white transition-colors"
          >
            <ShoppingBag size={14} />В корзину · 5 мл
          </button>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-warm-gray uppercase tracking-wider">
          {product.brand}
        </p>
        <h3 className="text-sm font-medium group-hover:text-gold transition-colors">
          {product.name}
        </h3>
        <p className="text-sm">
          от{" "}
          <span className="font-medium">
            {product.price5ml.toLocaleString("ru-RU")} ₽
          </span>
        </p>
      </div>
    </Link>
  );
}
