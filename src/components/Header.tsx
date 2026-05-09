"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Heart, User, Menu, X, Search } from "lucide-react";
import { useCartStore } from "@/store/cart";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const toggleCart = useCartStore((s) => s.toggleCart);

  return (
    <header className="sticky top-0 z-50 bg-soft-white/95 backdrop-blur-sm border-b border-cream-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Меню"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link href="/" className="flex flex-col items-center">
            <span className="text-xl lg:text-2xl font-light tracking-[0.2em] text-charcoal uppercase">
              Parfum
            </span>
            <span className="text-[10px] tracking-[0.3em] text-warm-gray uppercase">
              Нишевая парфюмерия
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/catalog"
              className="text-sm tracking-wider uppercase text-charcoal hover:text-gold transition-colors"
            >
              Каталог
            </Link>
            <Link
              href="/catalog?mood=Свежие"
              className="text-sm tracking-wider uppercase text-charcoal hover:text-gold transition-colors"
            >
              Свежие
            </Link>
            <Link
              href="/catalog?mood=Сладкие"
              className="text-sm tracking-wider uppercase text-charcoal hover:text-gold transition-colors"
            >
              Сладкие
            </Link>
            <Link
              href="/catalog?mood=Древесные"
              className="text-sm tracking-wider uppercase text-charcoal hover:text-gold transition-colors"
            >
              Древесные
            </Link>
            <Link
              href="/quiz"
              className="text-sm tracking-wider uppercase text-gold-dark hover:text-gold transition-colors"
            >
              Подобрать аромат
            </Link>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:text-gold transition-colors"
              aria-label="Поиск"
            >
              <Search size={20} />
            </button>
            <Link
              href="/account"
              className="p-2 hover:text-gold transition-colors hidden sm:block"
              aria-label="Личный кабинет"
            >
              <User size={20} />
            </Link>
            <Link
              href="/account?tab=favorites"
              className="p-2 hover:text-gold transition-colors hidden sm:block"
              aria-label="Избранное"
            >
              <Heart size={20} />
            </Link>
            <button
              onClick={toggleCart}
              className="p-2 hover:text-gold transition-colors relative"
              aria-label="Корзина"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gold text-white text-[10px] flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <div className="relative">
              <input
                type="text"
                placeholder="Найти аромат, бренд..."
                className="w-full border border-cream-dark rounded-none px-4 py-3 pr-10 text-sm bg-white focus:outline-none focus:border-gold"
                autoFocus
              />
              <Search
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray"
              />
            </div>
          </div>
        )}
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-cream-dark bg-soft-white animate-fade-in">
          <nav className="flex flex-col py-4 px-4 gap-1">
            <Link
              href="/catalog"
              className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Каталог
            </Link>
            <Link
              href="/catalog?mood=Свежие"
              className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Свежие
            </Link>
            <Link
              href="/catalog?mood=Сладкие"
              className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Сладкие
            </Link>
            <Link
              href="/catalog?mood=Древесные"
              className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Древесные
            </Link>
            <Link
              href="/catalog?mood=Восточные"
              className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Восточные
            </Link>
            <Link
              href="/catalog?mood=Цветочные"
              className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Цветочные
            </Link>
            <Link
              href="/quiz"
              className="py-3 px-2 text-sm tracking-wider uppercase text-gold-dark hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Подобрать аромат
            </Link>
            <div className="border-t border-cream-dark mt-2 pt-2">
              <Link
                href="/account"
                className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User size={16} /> Личный кабинет
              </Link>
              <Link
                href="/account?tab=favorites"
                className="py-3 px-2 text-sm tracking-wider uppercase hover:text-gold transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Heart size={16} /> Избранное
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
