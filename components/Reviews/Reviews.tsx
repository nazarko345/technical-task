import css from "./Reviews.module.css";
import { Truck } from "@/lib/store/globalStore.js";

type ReviewsProps = {
  tabActive: string;
  trucks: Truck;
};

export default function Reviews({ tabActive, trucks }: ReviewsProps) {
  return (
    <>
      {tabActive === "reviews" && (
        <div id="reviews-section" className={css.list}>
          {trucks.reviews?.map((review, idx) => (
            <div key={idx} className={css.item}>
              <div className={css.reviewHeader}>
                <div className={css.avatar}>
                  {review.reviewer_name.charAt(0)}
                </div>
                <div>
                  <p className={css.title}>{review.reviewer_name}</p>
                  <div className={css.starsWraper}>
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`${css.starIcon} ${
                          i < review.reviewer_rating
                            ? css.filledStar
                            : css.starIcon
                        }`}
                        width="16"
                        height="16"
                      >
                        <use xlinkHref="/sprite.svg#icon-star"></use>
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className={css.description}>{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
