"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { products, brands, moods } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal, X } from "lucide-react";

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialMood = searchParams.get("mood") || "";

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>(
    initialMood ? [initialMood] : []
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [selectedVolume, setSelectedVolume] = useState<"" | "5" | "10">("");
  const [sortBy, setSortBy] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = products;

    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }
    if (selectedMoods.length > 0) {
      result = result.filter((p) =>
        p.mood.some((m) => selectedMoods.includes(m))
      );
    }
    if (priceRange[0] > 0 || priceRange[1] < 3000) {
      const priceKey = selectedVolume === "10" ? "price10ml" : "price5ml";
      result = result.filter(
        (p) => p[priceKey] >= priceRange[0] && p[priceKey] <= priceRange[1]
      );
    }

    const priceKey = selectedVolume === "10" ? "price10ml" : "price5ml";
    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a[priceKey] - b[priceKey]);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b[priceKey] - a[priceKey]);
    } else if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedBrands, selectedMoods, priceRange, selectedVolume, sortBy]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleMood = (mood: string) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setSelectedMoods([]);
    setPriceRange([0, 3000]);
    setSelectedVolume("");
  };

  const hasFilters =
    selectedBrands.length > 0 ||
    selectedMoods.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 3000 ||
    selectedVolume !== "";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-light tracking-wide">
            Каталог
          </h1>
          <p className="text-warm-gray text-sm mt-1">
            {filtered.length}{" "}
            {filtered.length === 1
              ? "аромат"
              : filtered.length >= 2 && filtered.length <= 4
                ? "аромата"
                : "ароматов"}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-cream-dark px-3 py-2 text-sm bg-white focus:outline-none focus:border-gold"
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
            <option value="name">По названию</option>
          </select>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="lg:hidden flex items-center gap-2 border border-cream-dark px-3 py-2 text-sm"
          >
            <SlidersHorizontal size={16} />
            Фильтры
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Filters sidebar */}
        <aside
          className={`${
            filtersOpen ? "fixed inset-0 z-40 bg-white p-6 overflow-y-auto" : "hidden"
          } lg:block lg:relative lg:w-60 lg:flex-shrink-0`}
        >
          <div className="flex items-center justify-between lg:hidden mb-6">
            <h2 className="text-lg font-medium">Фильтры</h2>
            <button onClick={() => setFiltersOpen(false)}>
              <X size={24} />
            </button>
          </div>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-gold-dark hover:text-gold mb-6 underline"
            >
              Сбросить фильтры
            </button>
          )}

          <div className="space-y-6">
            {/* Mood */}
            <div>
              <h3 className="text-sm font-medium tracking-wider uppercase mb-3">
                Настроение
              </h3>
              <div className="space-y-2">
                {moods.map((mood) => (
                  <label
                    key={mood}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedMoods.includes(mood)}
                      onChange={() => toggleMood(mood)}
                      className="w-4 h-4 accent-gold"
                    />
                    <span className="text-sm">{mood}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div>
              <h3 className="text-sm font-medium tracking-wider uppercase mb-3">
                Бренд
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {brands.map((brand) => (
                  <label
                    key={brand}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 accent-gold"
                    />
                    <span className="text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Volume */}
            <div>
              <h3 className="text-sm font-medium tracking-wider uppercase mb-3">
                Объём
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setSelectedVolume(selectedVolume === "5" ? "" : "5")
                  }
                  className={`px-4 py-2 border text-sm ${
                    selectedVolume === "5"
                      ? "border-gold bg-gold text-white"
                      : "border-cream-dark hover:border-gold"
                  }`}
                >
                  5 мл
                </button>
                <button
                  onClick={() =>
                    setSelectedVolume(selectedVolume === "10" ? "" : "10")
                  }
                  className={`px-4 py-2 border text-sm ${
                    selectedVolume === "10"
                      ? "border-gold bg-gold text-white"
                      : "border-cream-dark hover:border-gold"
                  }`}
                >
                  10 мл
                </button>
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-sm font-medium tracking-wider uppercase mb-3">
                Цена
              </h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([Number(e.target.value), priceRange[1]])
                  }
                  className="w-20 border border-cream-dark px-2 py-1.5 text-sm"
                  placeholder="от"
                />
                <span className="text-warm-gray">—</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Number(e.target.value)])
                  }
                  className="w-20 border border-cream-dark px-2 py-1.5 text-sm"
                  placeholder="до"
                />
                <span className="text-sm text-warm-gray">₽</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setFiltersOpen(false)}
            className="lg:hidden w-full mt-8 bg-charcoal text-white py-3 text-sm tracking-wider uppercase"
          >
            Показать ({filtered.length})
          </button>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-warm-gray mb-4">Ничего не найдено</p>
              <button
                onClick={clearFilters}
                className="text-sm text-gold-dark hover:text-gold underline"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-warm-gray">
          Загрузка каталога...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
