"use client";

import Link from "next/link";

interface ConsentCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}

export default function ConsentCheckbox({
  checked,
  onChange,
  id = "consent",
}: ConsentCheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-start gap-3 cursor-pointer group">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 w-4 h-4 border-2 border-cream-dark rounded-sm accent-gold flex-shrink-0"
      />
      <span className="text-xs text-warm-gray leading-relaxed">
        Я даю{" "}
        <Link
          href="/consent"
          className="underline hover:text-gold"
          target="_blank"
        >
          согласие на обработку персональных данных
        </Link>{" "}
        в соответствии с{" "}
        <Link
          href="/privacy"
          className="underline hover:text-gold"
          target="_blank"
        >
          политикой обработки персональных данных
        </Link>
      </span>
    </label>
  );
}
