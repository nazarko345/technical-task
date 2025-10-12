"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import css from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  return (
    <div className={css.container}>
      <Link href="/">
        <svg className={css.logoWrapper}>
          <use className={css.logo} href="/sprite.svg#icon-logo" />
        </svg>
      </Link>
      <nav className={css.navWrapper}>
        <Link
          href="/"
          className={clsx(css.link, {
            [css.active]: pathname === "/",
          })}
        >
          Home
        </Link>
        <Link
          href="/catalog"
          className={clsx(css.link, {
            [css.active]: pathname === "/catalog",
          })}
        >
          Catalog
        </Link>
      </nav>
    </div>
  );
}
