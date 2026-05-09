"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ConsentCheckbox from "@/components/ConsentCheckbox";
import {
  User,
  Heart,
  ShoppingBag,
  FileDown,
  Lock,
  LogIn,
} from "lucide-react";

const mockOrders = [
  {
    id: "ORD-2024-001",
    date: "2024-12-15",
    status: "Доставлен",
    items: [
      { name: "Baccarat Rouge 540", volume: "5 мл", qty: 2, price: 1780 },
      { name: "Lost Cherry", volume: "10 мл", qty: 1, price: 1690 },
    ],
    total: 3470,
  },
  {
    id: "ORD-2024-002",
    date: "2025-01-08",
    status: "В пути",
    items: [
      { name: "Aventus", volume: "10 мл", qty: 1, price: 1790 },
    ],
    total: 1790,
  },
];

function AccountContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "orders";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isB2B, setIsB2B] = useState(false);
  const [loginConsent, setLoginConsent] = useState(false);
  const favorites = useCartStore((s) => s.favorites);
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn size={24} className="text-warm-gray" />
          </div>
          <h1 className="text-2xl font-light mb-2">Личный кабинет</h1>
          <p className="text-warm-gray text-sm">
            Войдите, чтобы видеть историю заказов и избранное
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!loginConsent) return;
            setIsLoggedIn(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm text-warm-gray mb-1">
              Телефон или Email
            </label>
            <input
              type="text"
              className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
              placeholder="+7 (___) ___-__-__ или email"
            />
          </div>
          <div>
            <label className="block text-sm text-warm-gray mb-1">Пароль</label>
            <input
              type="password"
              className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
              placeholder="Ваш пароль"
            />
          </div>

          <div>
            <ConsentCheckbox
              checked={loginConsent}
              onChange={setLoginConsent}
              id="login-consent"
            />
          </div>

          <button
            type="submit"
            disabled={!loginConsent}
            className="w-full bg-charcoal text-white py-3.5 text-sm tracking-wider uppercase hover:bg-gold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Войти
          </button>
        </form>

        <div className="mt-6 text-center">
          <label className="flex items-center justify-center gap-2 text-sm text-warm-gray cursor-pointer">
            <input
              type="checkbox"
              checked={isB2B}
              onChange={(e) => setIsB2B(e.target.checked)}
              className="accent-gold"
            />
            Я оптовый клиент (B2B)
          </label>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "orders", label: "Заказы", icon: ShoppingBag },
    { id: "favorites", label: "Избранное", icon: Heart },
    { id: "profile", label: "Профиль", icon: User },
    ...(isB2B ? [{ id: "b2b", label: "Опт", icon: FileDown }] : []),
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="text-2xl sm:text-3xl font-light tracking-wide mb-8">
        Личный кабинет
      </h1>

      <div className="flex gap-1 border-b border-cream-dark mb-8 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm tracking-wider whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-gold text-charcoal"
                  : "border-transparent text-warm-gray hover:text-charcoal"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "orders" && (
        <div className="space-y-4">
          {mockOrders.map((order) => (
            <div key={order.id} className="border border-cream-dark p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-xs text-warm-gray">{order.date}</p>
                </div>
                <span
                  className={`text-xs px-3 py-1 ${
                    order.status === "Доставлен"
                      ? "bg-green-50 text-green-700"
                      : "bg-blue-50 text-blue-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm py-1">
                  <span>
                    {item.name} ({item.volume}) × {item.qty}
                  </span>
                  <span>{item.price.toLocaleString("ru-RU")} ₽</span>
                </div>
              ))}
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-cream">
                <span className="font-medium">
                  Итого: {order.total.toLocaleString("ru-RU")} ₽
                </span>
                <button className="text-sm text-gold-dark hover:text-gold">
                  Повторить заказ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "favorites" && (
        <div>
          {favoriteProducts.length === 0 ? (
            <p className="text-center text-warm-gray py-12">
              В избранном пока пусто
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {favoriteProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "profile" && (
        <div className="max-w-lg space-y-4">
          <div>
            <label className="block text-sm text-warm-gray mb-1">Имя</label>
            <input
              type="text"
              defaultValue="Александр"
              className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-sm text-warm-gray mb-1">
              Телефон
            </label>
            <input
              type="tel"
              defaultValue="+7 (999) 123-45-67"
              className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-sm text-warm-gray mb-1">Email</label>
            <input
              type="email"
              defaultValue="alex@example.com"
              className="w-full border border-cream-dark px-4 py-3 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <button className="bg-charcoal text-white px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold transition-colors">
            Сохранить
          </button>
        </div>
      )}

      {activeTab === "b2b" && (
        <div className="space-y-6">
          <div className="bg-cream/50 border border-cream-dark/30 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Lock size={20} className="text-gold" />
              <h2 className="text-lg font-medium">Оптовый раздел</h2>
            </div>
            <p className="text-sm text-warm-gray mb-6">
              Специальные цены для оптовых клиентов. Минимальный заказ от 50 000
              ₽.
            </p>
            <button className="flex items-center gap-2 bg-charcoal text-white px-6 py-3 text-sm tracking-wider uppercase hover:bg-gold transition-colors">
              <FileDown size={16} />
              Скачать прайс-лист (Excel)
            </button>
          </div>

          <div className="border border-cream-dark p-6">
            <h3 className="font-medium mb-4">Оптовые цены</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-cream-dark">
                    <th className="text-left py-2 pr-4">Аромат</th>
                    <th className="text-left py-2 pr-4">Бренд</th>
                    <th className="text-right py-2 pr-4">5 мл (опт)</th>
                    <th className="text-right py-2">10 мл (опт)</th>
                  </tr>
                </thead>
                <tbody>
                  {products.slice(0, 6).map((p) => (
                    <tr key={p.id} className="border-b border-cream">
                      <td className="py-2 pr-4">{p.name}</td>
                      <td className="py-2 pr-4 text-warm-gray">{p.brand}</td>
                      <td className="py-2 pr-4 text-right">
                        {Math.round(p.price5ml * 0.7).toLocaleString("ru-RU")} ₽
                      </td>
                      <td className="py-2 text-right">
                        {Math.round(p.price10ml * 0.7).toLocaleString("ru-RU")}{" "}
                        ₽
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto px-4 py-16 text-center text-warm-gray">
          Загрузка...
        </div>
      }
    >
      <AccountContent />
    </Suspense>
  );
}
