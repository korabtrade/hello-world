"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import ConsentCheckbox from "@/components/ConsentCheckbox";
import { Check } from "lucide-react";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const totalPrice = useCartStore((s) => s.totalPrice());
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    messenger: "telegram",
    messengerHandle: "",
    delivery: "cdek",
    payment: "online",
    address: "",
    comment: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={32} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-light mb-4">Заказ оформлен!</h1>
        <p className="text-warm-gray mb-8">
          Мы свяжемся с вами для подтверждения заказа через выбранный мессенджер.
        </p>
        <Link
          href="/catalog"
          className="inline-block bg-charcoal text-white px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold transition-colors"
        >
          Продолжить покупки
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-warm-gray mb-6">Корзина пуста</p>
        <Link
          href="/catalog"
          className="inline-block bg-charcoal text-white px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold transition-colors"
        >
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="text-2xl sm:text-3xl font-light tracking-wide mb-8">
        Оформление заказа
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Contact */}
          <section>
            <h2 className="text-lg font-medium mb-4">Контактные данные</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-warm-gray mb-1">
                  Имя *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  placeholder="Ваше имя"
                />
              </div>
              <div>
                <label className="block text-sm text-warm-gray mb-1">
                  Телефон *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  placeholder="+7 (___) ___-__-__"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-warm-gray mb-1">
                    Мессенджер
                  </label>
                  <select
                    value={form.messenger}
                    onChange={(e) =>
                      setForm({ ...form, messenger: e.target.value })
                    }
                    className="w-full border border-cream-dark px-4 py-3 text-sm bg-white focus:outline-none focus:border-gold"
                  >
                    <option value="telegram">Telegram</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="max">Макс</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-warm-gray mb-1">
                    Ник / номер
                  </label>
                  <input
                    type="text"
                    value={form.messengerHandle}
                    onChange={(e) =>
                      setForm({ ...form, messengerHandle: e.target.value })
                    }
                    className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
                    placeholder="@username"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Delivery */}
          <section>
            <h2 className="text-lg font-medium mb-4">Доставка</h2>
            <div className="space-y-3">
              {[
                { value: "cdek", label: "СДЭК", desc: "3–7 дней по России" },
                {
                  value: "courier",
                  label: "Курьер",
                  desc: "1–2 дня (Москва, СПб)",
                },
                { value: "pickup", label: "Самовывоз", desc: "Москва" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-center gap-3 border p-4 cursor-pointer transition-colors ${
                    form.delivery === opt.value
                      ? "border-gold bg-gold/5"
                      : "border-cream-dark hover:border-gold"
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value={opt.value}
                    checked={form.delivery === opt.value}
                    onChange={(e) =>
                      setForm({ ...form, delivery: e.target.value })
                    }
                    className="accent-gold"
                  />
                  <div>
                    <span className="text-sm font-medium">{opt.label}</span>
                    <p className="text-xs text-warm-gray">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
            {form.delivery !== "pickup" && (
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full border border-cream-dark px-4 py-3 text-sm mt-4 focus:outline-none focus:border-gold"
                placeholder="Адрес доставки"
              />
            )}
          </section>

          {/* Payment */}
          <section>
            <h2 className="text-lg font-medium mb-4">Оплата</h2>
            <div className="space-y-3">
              {[
                { value: "online", label: "Онлайн оплата" },
                { value: "cash", label: "При получении" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-center gap-3 border p-4 cursor-pointer transition-colors ${
                    form.payment === opt.value
                      ? "border-gold bg-gold/5"
                      : "border-cream-dark hover:border-gold"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={form.payment === opt.value}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                    className="accent-gold"
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Comment */}
          <div>
            <label className="block text-sm text-warm-gray mb-1">
              Комментарий к заказу
            </label>
            <textarea
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              className="w-full border border-cream-dark px-4 py-3 text-sm h-24 resize-none focus:outline-none focus:border-gold"
              placeholder="Пожелания по заказу..."
            />
          </div>

          {/* Consent */}
          <div>
            <ConsentCheckbox checked={consent} onChange={setConsent} />
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-cream/50 border border-cream-dark/30 p-6 sticky top-24">
            <h2 className="text-lg font-medium mb-4">Ваш заказ</h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.volume}`}
                  className="flex gap-3"
                >
                  <div className="relative w-12 h-14 bg-cream flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{item.name}</p>
                    <p className="text-xs text-warm-gray">
                      {item.volume} мл × {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-medium whitespace-nowrap">
                    {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-cream-dark pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-medium">Итого:</span>
                <span className="text-xl font-medium">
                  {totalPrice.toLocaleString("ru-RU")} ₽
                </span>
              </div>
            </div>
            <button
              type="submit"
              disabled={!consent}
              className="w-full bg-charcoal text-white py-3.5 text-sm tracking-wider uppercase hover:bg-gold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Оформить заказ
            </button>
            {!consent && (
              <p className="text-xs text-red-500 mt-2 text-center">
                Необходимо дать согласие на обработку данных
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
