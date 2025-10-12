"use client";
import TrucksItem from "@/components/TrucksItem/TrucksItem";
import css from "./TrucksList.module.css";
import LoadMoreBtn from "@/components/LoadMoreBtn/LoadMoreBtn";
import { useTrucksStore } from "@/lib/store/globalStore";

export default function TrucksList() {
  const trucks = useTrucksStore((state) => state.trucks);

  return (
    <ul className={css.list}>
      {trucks.map((truck) => (
        <li className={css.item} key={truck.id}>
          <TrucksItem truck={truck} />
        </li>
      ))}
      <LoadMoreBtn />
    </ul>
  );
}
