import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <h3 className="text-lg font-light tracking-[0.2em] uppercase text-white mb-4">
              Parfum
            </h3>
            <p className="text-sm leading-relaxed text-white/60">
              Нишевая и люксовая парфюмерия в отливантах. Попробуйте аромат перед
              покупкой полного флакона.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                aria-label="Telegram"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm tracking-wider uppercase text-white mb-4">
              Каталог
            </h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/catalog?mood=Свежие"
                className="text-sm hover:text-gold transition-colors"
              >
                Свежие ароматы
              </Link>
              <Link
                href="/catalog?mood=Сладкие"
                className="text-sm hover:text-gold transition-colors"
              >
                Сладкие ароматы
              </Link>
              <Link
                href="/catalog?mood=Древесные"
                className="text-sm hover:text-gold transition-colors"
              >
                Древесные ароматы
              </Link>
              <Link
                href="/catalog?mood=Восточные"
                className="text-sm hover:text-gold transition-colors"
              >
                Восточные ароматы
              </Link>
              <Link
                href="/catalog?mood=Цветочные"
                className="text-sm hover:text-gold transition-colors"
              >
                Цветочные ароматы
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm tracking-wider uppercase text-white mb-4">
              Информация
            </h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/privacy"
                className="text-sm hover:text-gold transition-colors"
              >
                Политика конфиденциальности
              </Link>
              <Link
                href="/consent"
                className="text-sm hover:text-gold transition-colors"
              >
                Согласие на обработку данных
              </Link>
              <Link
                href="/catalog"
                className="text-sm hover:text-gold transition-colors"
              >
                Все ароматы
              </Link>
              <Link
                href="/quiz"
                className="text-sm hover:text-gold transition-colors"
              >
                Подобрать аромат
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm tracking-wider uppercase text-white mb-4">
              Контакты
            </h4>
            <div className="flex flex-col gap-2 text-sm">
              <p>Telegram: @parfum_store</p>
              <p>WhatsApp: +7 (999) 123-45-67</p>
              <p>Макс: @parfum_store</p>
              <p className="mt-4 text-white/50">
                Доставка по всей России: СДЭК, курьер, самовывоз
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Parfum. Все права защищены.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Политика конфиденциальности
            </Link>
            <Link
              href="/consent"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Согласие на обработку
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
