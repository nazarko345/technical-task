import css from "./TruckInfo.module.css";
import Image from "next/image";
import type { Truck } from "@/lib/store/globalStore";

type TruckDetailsProps = {
  truck: Truck;
};

export default function TruckInfo({truck}: TruckDetailsProps) {
  return (
    <div className={css.container}>
      <div className={css.infoContainer}>
        <div className={css.infoSmallerContainer}>
          <h3 className={css.name}>{truck.name}</h3>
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
            <p className={css.price}>€{truck.price}</p>
          </div>
        </div>
        <div className={css.gallery}>
          {truck.gallery.map((img, index) => (
            <Image
              className={css.img}
              key={index}
              src={img.original}
              alt={truck.description || "Truck image"}
              width={400}
              height={300}
            />
          ))}
        </div>
        <p className={css.descriprion}>{truck.description}</p>
      </div>
    </div>
  );
}
