import css from "./TruckDetails.module.css";
import type { Truck } from "@/lib/store/globalStore";

type TruckDetailsProps = {
  truck: Truck;
};

export default function TruckDetails({ truck }: TruckDetailsProps) {
  return (
    <div className={css.container}>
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
        <p className={css.option}>
          <svg className={css.optionIcon} width="20" height="20">
            <use href="/sprite.svg#icon-fuel-pump" />
          </svg>
          {truck.engine}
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
      <div className={css.detailsWrapper}>
        <h3 className={css.title}>Vehicle details</h3>
        <ul className={css.detailsList}>
          <li className={css.item}>
            <span className={css.first}>Form</span>
            <span className={css.second}>{truck.form}</span>
          </li>
          <li className={css.item}>
            <span className={css.first}>Length</span>
            <span className={css.second}>{truck.length}</span>
          </li>
          <li className={css.item}>
            <span className={css.first}>Width</span>
            <span className={css.second}>{truck.width}</span>
          </li>
          <li className={css.item}>
            <span className={css.first}>Height</span>
            <span className={css.second}>{truck.height}</span>
          </li>
          <li className={css.item}>
            <span className={css.first}>Tank</span>
            <span className={css.second}>{truck.tank}</span>
          </li>
          <li className={css.item}>
            <span className={css.first}>Consumption</span>
            <span className={css.second}>{truck.consumption}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
