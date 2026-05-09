"use client";

import { useState } from "react";
import { products } from "@/data/products";
import {
  Upload,
  Download,
  Package,
  DollarSign,
  Users,
  BarChart3,
  Search,
} from "lucide-react";

const suppliers = [
  { name: "Поставщик Альфа", count: 42 },
  { name: "Поставщик Бета", count: 35 },
  { name: "Поставщик Гамма", count: 28 },
  { name: "NichePerfume Group", count: 56 },
  { name: "FragranceWorld", count: 47 },
  { name: "ParfumExpress", count: 31 },
  { name: "AromaDistribution", count: 19 },
  { name: "LuxScent Supply", count: 52 },
  { name: "Eastern Fragrances", count: 38 },
  { name: "Premium Aromas", count: 24 },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("products");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { id: "products", label: "Товары", icon: Package },
    { id: "prices", label: "Цены", icon: DollarSign },
    { id: "suppliers", label: "Поставщики", icon: Users },
    { id: "analytics", label: "Аналитика", icon: BarChart3 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-light tracking-wide">Админ-панель</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-charcoal text-white px-4 py-2 text-sm hover:bg-gold transition-colors">
            <Upload size={16} />
            Импорт (CSV/Excel)
          </button>
          <button className="flex items-center gap-2 border border-cream-dark px-4 py-2 text-sm hover:border-gold transition-colors">
            <Download size={16} />
            Экспорт
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Товаров", value: products.length, color: "text-blue-600" },
          { label: "В наличии", value: products.filter((p) => p.inStock).length, color: "text-green-600" },
          { label: "Поставщиков", value: String(suppliers.length), color: "text-purple-600" },
          { label: "Заказов (сегодня)", value: "24", color: "text-gold" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-cream-dark p-4"
          >
            <p className={`text-2xl font-light ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-warm-gray mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-1 border-b border-cream-dark mb-6 overflow-x-auto">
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

      {activeTab === "products" && (
        <div>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Найти товар..."
                className="w-full border border-cream-dark px-4 py-2.5 pr-10 text-sm focus:outline-none focus:border-gold"
              />
              <Search
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-cream/50 border-b border-cream-dark">
                  <th className="text-left py-3 px-4">Название</th>
                  <th className="text-left py-3 px-4">Бренд</th>
                  <th className="text-right py-3 px-4">5 мл</th>
                  <th className="text-right py-3 px-4">10 мл</th>
                  <th className="text-center py-3 px-4">Статус</th>
                  <th className="text-center py-3 px-4">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-cream hover:bg-cream/30 transition-colors"
                  >
                    <td className="py-3 px-4 font-medium">{product.name}</td>
                    <td className="py-3 px-4 text-warm-gray">
                      {product.brand}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {product.price5ml.toLocaleString("ru-RU")} ₽
                    </td>
                    <td className="py-3 px-4 text-right">
                      {product.price10ml.toLocaleString("ru-RU")} ₽
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`text-xs px-2 py-1 ${
                          product.inStock
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {product.inStock ? "В наличии" : "Нет"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button className="text-xs text-gold-dark hover:text-gold">
                        Редактировать
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-cream/30 border border-dashed border-cream-dark p-8 text-center">
            <Upload size={32} className="mx-auto text-warm-gray mb-3" />
            <p className="text-sm text-warm-gray mb-2">
              Загрузите файл CSV или Excel для массового обновления товаров
            </p>
            <p className="text-xs text-warm-gray mb-4">
              Формат: Название, Бренд, Цена 5мл, Цена 10мл, Наличие
            </p>
            <button className="bg-charcoal text-white px-6 py-2 text-sm hover:bg-gold transition-colors">
              Выбрать файл
            </button>
          </div>
        </div>
      )}

      {activeTab === "prices" && (
        <div>
          <div className="bg-cream/50 border border-cream-dark/30 p-6 mb-6">
            <h3 className="font-medium mb-2">Ежедневное обновление цен</h3>
            <p className="text-sm text-warm-gray mb-4">
              Цены автоматически обновляются из файлов поставщиков. Названия
              товаров не изменяются. Товары из разных поставщиков не
              объединяются.
            </p>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-charcoal text-white px-4 py-2 text-sm hover:bg-gold transition-colors">
                <Upload size={16} />
                Загрузить прайс
              </button>
              <button className="flex items-center gap-2 border border-cream-dark px-4 py-2 text-sm hover:border-gold transition-colors">
                <Download size={16} />
                Скачать текущий прайс
              </button>
            </div>
          </div>

          <p className="text-sm text-warm-gray">
            Последнее обновление: 09.05.2026, 10:30:00
          </p>
        </div>
      )}

      {activeTab === "suppliers" && (
        <div>
          <p className="text-sm text-warm-gray mb-4">
            Управление поставщиками. Каждый поставщик имеет свой прайс-лист.
            Товары из разных поставщиков строго разделены.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {suppliers.map((supplier) => (
              <div
                key={supplier.name}
                className="border border-cream-dark p-4 hover:border-gold transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{supplier.name}</span>
                  <span className="text-xs text-green-600">Активен</span>
                </div>
                <p className="text-xs text-warm-gray">
                  Товаров: {supplier.count}
                </p>
                <p className="text-xs text-warm-gray">
                  Обновлён: 09.05.2026
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "analytics" && (
        <div className="text-center py-12">
          <BarChart3 size={48} className="mx-auto text-warm-gray mb-4" />
          <p className="text-warm-gray mb-2">Яндекс Метрика подключена</p>
          <p className="text-sm text-warm-gray">
            Детальная аналитика доступна в{" "}
            <a
              href="https://metrika.yandex.ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-dark hover:text-gold underline"
            >
              Яндекс Метрике
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
