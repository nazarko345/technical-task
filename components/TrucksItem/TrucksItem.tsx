import Image from "next/image";
import Link from "next/link";
import css from "./TrucksItem.module.css";
import { useTrucksStore } from "@/lib/store/globalStore";

import type { Truck } from "@/lib/store/globalStore.js";

type TrucksItemProps = {
  truck: Truck;
};

export default function TrucksItem({ truck }: TrucksItemProps) {
  const toggleFavorite = useTrucksStore((state) => state.toggleFavorite);
  const favorites = useTrucksStore((state) => state.favorites);

  const isFavorite = favorites.some((fav) => fav.id === truck.id);
  return (
    <>
      <div className={css.imageWrapper}>
        <Image
          className={css.truckImg}
          src={truck.gallery[0].original}
          alt={truck.name}
          fill
        />
      </div>

      <div className={css.truckInfo}> 
        <div className={css.firstWrapper}>
          <h3 className={css.name}>{truck.name}</h3>
          <div className={css.priceWrapper}>
            <p className={css.price}>€{truck.price}</p>
            <button
              className={css.heartButton}
              onClick={() => toggleFavorite(truck)}
              aria-label="Toggle favorite"
            >
              <svg
                className={css.heartIcon}
                fill={isFavorite ? "red" : "black"}
              >
                <use href="/sprite.svg#icon-heart" />
              </svg>
            </button>
          </div>
        </div>

        <div className={css.secondWrapper}>
          <span className={css.rating}>
            <svg className={css.starIcon} width="16" height="16">
              <use href="/sprite.svg#icon-star" />
            </svg>
            {truck.rating} ({truck.reviews.length} Reviews)
          </span>
          <span className={css.location}>
            <svg className={css.mapIcon} width="16" height="16">
              <use href="/sprite.svg#icon-map" />
            </svg>
            {truck.location}
          </span>
        </div>
        <p className={css.description}>{truck.description}</p>
        <div className={css.optionsWrapper}>
          {truck.AC && (
            <p className={css.option}>
              <svg className={css.optionIcon} width="20" height="20">
                <use href="/sprite.svg#icon-wind" />
              </svg>
              AC
            </p>
          )}
          <p className={css.option}>
            <svg className={css.optionIcon} width="20" height="20">
              <use href="/sprite.svg#icon-diagram" />
            </svg>
            {truck.transmission}
          </p>
          {truck.kitchen && (
            <p className={css.option}>
              <svg className={css.optionIcon} width="20" height="20">
                <use href="/sprite.svg#icon-cup-hot" />
              </svg>
              Kitchen
            </p>
          )}
          {truck.TV && (
            <p className={css.option}>
              <svg className={css.optionIcon} width="20" height="20">
                <use href="/sprite.svg#icon-tv" />
              </svg>
              TV
            </p>
          )}
          {truck.bathroom && (
            <p className={css.option}>
              <svg className={css.optionIcon} width="20" height="20">
                <use href="/sprite.svg#icon-ph_shower" />
              </svg>
              Bathroom
            </p>
          )}
        </div>
        <Link className={css.button} href={`/catalog/${truck.id}`}>
          Show more
        </Link>
      </div>
    </>
  );
}
