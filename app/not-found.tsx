"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>404</h1>
      <h2>Упс! Щось пішло не так</h2>
      <p className="text-gray-600 mb-6">
        Сторінку, яку ви шукаєте, не знайдено або виникла помилка під час
        завантаження.
      </p>

      <Link
        href="/"      >
        Повернутись на головну
      </Link>
    </div>
  );
}
