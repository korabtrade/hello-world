"use client";

import { X, Plus, Minus, Trash2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";

export default function CartDrawer() {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity } =
    useCartStore();
  const totalPrice = useCartStore((s) => s.totalPrice());

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-50"
        onClick={() => setCartOpen(false)}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl animate-slide-in flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-cream-dark">
          <h2 className="text-lg font-light tracking-wider uppercase">
            Корзина
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            className="p-1 hover:text-gold transition-colors"
            aria-label="Закрыть"
          >
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <p className="text-warm-gray mb-6">Корзина пуста</p>
            <Link
              href="/catalog"
              onClick={() => setCartOpen(false)}
              className="bg-charcoal text-white px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold transition-colors"
            >
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.volume}`}
                  className="flex gap-4 py-4 border-b border-cream last:border-0"
                >
                  <div className="relative w-16 h-20 flex-shrink-0 bg-cream">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-warm-gray uppercase tracking-wider">
                      {item.brand}
                    </p>
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-warm-gray mt-0.5">
                      {item.volume} мл
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.volume,
                              item.quantity - 1
                            )
                          }
                          className="w-7 h-7 border border-cream-dark flex items-center justify-center hover:border-gold transition-colors"
                          aria-label="Уменьшить количество"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.volume,
                              item.quantity + 1
                            )
                          }
                          className="w-7 h-7 border border-cream-dark flex items-center justify-center hover:border-gold transition-colors"
                          aria-label="Увеличить количество"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">
                          {(item.price * item.quantity).toLocaleString("ru-RU")}{" "}
                          ₽
                        </span>
                        <button
                          onClick={() =>
                            removeItem(item.productId, item.volume)
                          }
                          className="text-warm-gray hover:text-red-500 transition-colors"
                          aria-label="Удалить"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-cream-dark px-6 py-5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm uppercase tracking-wider">Итого:</span>
                <span className="text-lg font-medium">
                  {totalPrice.toLocaleString("ru-RU")} ₽
                </span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="block w-full bg-charcoal text-white text-center py-3.5 text-sm tracking-wider uppercase hover:bg-gold transition-colors"
              >
                Оформить заказ
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
