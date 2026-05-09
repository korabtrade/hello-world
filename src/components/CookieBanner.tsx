"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cart";

export default function CookieBanner() {
  const cookiesAccepted = useCartStore((s) => s.cookiesAccepted);
  const acceptCookies = useCartStore((s) => s.acceptCookies);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || cookiesAccepted) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-charcoal text-white p-4 sm:p-6 shadow-lg animate-slide-up">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-sm leading-relaxed">
            Мы используем файлы cookies и Яндекс Метрику для аналитики и
            улучшения работы сайта. Продолжая использовать сайт, вы соглашаетесь
            с{" "}
            <Link href="/privacy" className="underline hover:text-gold">
              политикой обработки персональных данных
            </Link>
            .
          </p>
        </div>
        <button
          onClick={acceptCookies}
          className="bg-gold text-white px-6 py-2.5 text-sm tracking-wider uppercase hover:bg-gold-dark transition-colors whitespace-nowrap"
        >
          Принять
        </button>
      </div>
    </div>
  );
}
