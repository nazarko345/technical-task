import Link from "next/link";
import css from "./HeroInfo.module.css";

export default function HeroInfo() {
  return (
    <div className={css.hero}>
      <div className={css.mainContainer}>
        <div className={css.textContainer}>
          <h1 className={css.title}>Campers of your dreams</h1>
          <p className={css.subtitle}>
            You can find everything you want in our catalog
          </p>
        </div>
        <Link href="/catalog" className={css.link}>
          View Now
        </Link>
      </div>
    </div>
  );
}
