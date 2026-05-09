import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { ArrowRight, Sparkles, Leaf, TreePine, Moon, Flower2 } from "lucide-react";

const moodCategories = [
  { name: "Свежие", icon: Leaf, color: "from-emerald-50 to-teal-50", border: "border-emerald-200" },
  { name: "Сладкие", icon: Sparkles, color: "from-pink-50 to-rose-50", border: "border-pink-200" },
  { name: "Древесные", icon: TreePine, color: "from-amber-50 to-orange-50", border: "border-amber-200" },
  { name: "Восточные", icon: Moon, color: "from-purple-50 to-indigo-50", border: "border-purple-200" },
  { name: "Цветочные", icon: Flower2, color: "from-fuchsia-50 to-pink-50", border: "border-fuchsia-200" },
];

const newProducts = products.filter((p) => p.isNew);
const hitProducts = products.filter((p) => p.isHit);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1920&h=1080&fit=crop"
            alt="Премиальная парфюмерия"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <p className="text-gold text-xs sm:text-sm tracking-[0.3em] uppercase mb-4 animate-fade-in">
              Нишевая и люксовая парфюмерия
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight mb-6 animate-slide-up">
              Парфюмерия
              <br />
              <span className="text-gold-light">в отливантах</span>
            </h1>
            <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed animate-slide-up">
              Попробуйте аромат перед покупкой полного флакона.
              <br />
              Отливанты 5 и 10 мл с доставкой по всей России.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
              <Link
                href="/catalog"
                className="inline-flex items-center justify-center gap-2 bg-gold text-white px-8 py-3.5 text-sm tracking-wider uppercase hover:bg-gold-dark transition-colors"
              >
                Перейти в каталог
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white px-8 py-3.5 text-sm tracking-wider uppercase hover:bg-white/10 transition-colors"
              >
                Подобрать аромат
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light tracking-wide">
                Новинки
              </h2>
              <p className="text-warm-gray text-sm mt-1">
                Свежие поступления нишевой парфюмерии
              </p>
            </div>
            <Link
              href="/catalog?filter=new"
              className="text-sm text-gold-dark hover:text-gold flex items-center gap-1 tracking-wider uppercase"
            >
              Все <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&h=600&fit=crop"
            alt="Коллекция парфюмерии"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
            Попробуй перед покупкой
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4">
            Не уверены в выборе?
          </h2>
          <p className="text-white/70 max-w-lg mx-auto mb-8">
            Закажите отливант 5 мл и оцените аромат на своей коже. Это дешевле и
            разумнее, чем покупать полный флакон вслепую.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3.5 text-sm tracking-wider uppercase hover:bg-gold-dark transition-colors"
          >
            Пройти тест <Sparkles size={16} />
          </Link>
        </div>
      </section>

      {/* Hits */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light tracking-wide">
                Хиты продаж
              </h2>
              <p className="text-warm-gray text-sm mt-1">
                Самые популярные ароматы у наших клиентов
              </p>
            </div>
            <Link
              href="/catalog?filter=hits"
              className="text-sm text-gold-dark hover:text-gold flex items-center gap-1 tracking-wider uppercase"
            >
              Все <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {hitProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Mood categories */}
      <section className="py-16 lg:py-24 bg-cream/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-light tracking-wide mb-2">
              По настроению
            </h2>
            <p className="text-warm-gray text-sm">
              Выберите аромат под ваше настроение
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {moodCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  href={`/catalog?mood=${cat.name}`}
                  className={`group bg-gradient-to-br ${cat.color} border ${cat.border} rounded-lg p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                >
                  <Icon
                    size={32}
                    className="mx-auto mb-3 text-charcoal/70 group-hover:text-gold transition-colors"
                  />
                  <span className="text-sm font-medium tracking-wider">
                    {cat.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-light text-gold mb-2">500+</p>
              <p className="text-sm text-warm-gray">ароматов в каталоге</p>
            </div>
            <div>
              <p className="text-3xl font-light text-gold mb-2">СДЭК</p>
              <p className="text-sm text-warm-gray">доставка по всей России</p>
            </div>
            <div>
              <p className="text-3xl font-light text-gold mb-2">100%</p>
              <p className="text-sm text-warm-gray">оригинальная парфюмерия</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
