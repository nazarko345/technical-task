"use client";

import { useState } from "react";
import css from "./CatalogTabs.module.css";
import TruckInfo from "@/components/TruckInfo/TruckInfo";
import BookForm from "@/components/BookForm/BookForm";
import Reviews from "@/components/Reviews/Reviews";
import TruckDetails from "@/components/TruckDetails/TruckDetails";
import { Truck } from "@/lib/store/globalStore.js";

type TruckDetailsProps = {
  truck: Truck;
};

export default function CatalogTabs({ truck }: TruckDetailsProps) {
  const [activeTab, setActiveTab] = useState("features");

  return (
    <div className={css.container}>
      <TruckInfo truck={truck} />
      <div className={css.smallContainer}>
        <div className={css.nav}>
          <button
            className={`${css.navBtn} ${
              activeTab === "features" ? css.active : ""
            }`}
            onClick={() => setActiveTab("features")}
          >
            Features
          </button>
          <button
            className={`${css.navBtn} ${
              activeTab === "reviews" ? css.active : ""
            }`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews
          </button>
        </div>

        <div className={css.conditionsWrapper}>
          {activeTab === "features" ? (
            <TruckDetails truck={truck} />
          ) : (
            <Reviews tabActive={activeTab} trucks={truck} />
          )}

          <BookForm />
        </div>
      </div>
    </div>
  );
}
