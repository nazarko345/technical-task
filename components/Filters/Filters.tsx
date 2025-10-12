"use client";

import { useTrucksStore } from "@/lib/store/globalStore";
import css from "./Filters.module.css";

export default function Filters() {
  const filters = useTrucksStore((state) => state.filters);
  const setFilters = useTrucksStore((state) => state.setFilters);

  const handleToggle = (key: string, value: boolean | string) => {
    setFilters({ ...filters, [key]: value });
  };

  return (
    <div className={css.container}>
      <div className={css.locationWrapper}>
        <label className={css.label} htmlFor="location">
          Location
        </label>
        <div className={css.inputWrapper}>
          <input
            className={css.input}
            type="text"
            placeholder="City"
            name="location"
            value={filters.location || ""}
            onChange={(e) =>
              setFilters({ ...filters, location: e.target.value })
            }
          />
          <svg className={css.mapIcon} width="20" height="20">
            <use href="/sprite.svg#icon-map" />
          </svg>
        </div>
      </div>

      <div className={css.largeWrapper}>
        <p className={css.separateText}>Filters</p>
        <div className={css.wholeEquipmentWrapper}>
          <h3 className={css.titles}>Vehicle equipment</h3>
          <div className={css.wholeOptionsWrapper}>
            {["AC", "kitchen", "TV", "bathroom"].map((item) => (
              <button
                key={item}
                className={`${css.optionsWrapper} ${
                  filters[item as keyof typeof filters] ? css.active : ""
                }`}
                onClick={() =>
                  handleToggle(item, !filters[item as keyof typeof filters])
                }
              >
                <input
                  type="checkbox"
                  checked={Boolean(filters)}
                  readOnly
                  className={css.hiddenCheckbox}
                />
                <svg className={css.options} width="32" height="32">
                  <use
                    href={
                      item === "AC"
                        ? "/sprite.svg#icon-wind"
                        : item === "kitchen"
                        ? "/sprite.svg#icon-cup-hot"
                        : item === "TV"
                        ? "/sprite.svg#icon-tv"
                        : "/sprite.svg#icon-ph_shower"
                    }
                  />
                </svg>
                <p className={css.equipmentName}>{item}</p>
              </button>
            ))}
          </div>
        </div>

        <div className={css.wholeVechileWrapper}>
          <h3 className={css.titles}>Vehicle type</h3>
          <div className={css.smallerVechileWrapper}>
            {["Van", "Fully Integrated", "Alcove"].map((type) => (
              <button
                key={type}
                className={`${css.vechileWrapper} ${
                  filters.vehicleType === type ? css.active : ""
                }`}
                onClick={() => handleToggle("vehicleType", type)}
              >
                <input
                  type="radio"
                  name="vehicleType"
                  checked={filters.vehicleType === type}
                  readOnly
                  className={css.hiddenCheckbox}
                />
                <svg className={css.options} width="32" height="32">
                  <use
                    href={
                      type === "Van"
                        ? "/sprite.svg#icon-bi_grid-1x2"
                        : type === "Fully Integrated"
                        ? "/sprite.svg#icon-bi_grid"
                        : "/sprite.svg#icon-bi_grid-3x3-gap"
                    }
                  />
                </svg>
                <p className={css.vechileName}>{type}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button className={css.button} onClick={() => {}}>
        Search
      </button>
    </div>
  );
}
