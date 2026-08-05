import React from "react";
import homeData from "@/data/pages/home.json";

export function HomeReviewsSection() {
  return (
    <section className="home-section testimonial">
      <div className="home-heading">
        <div>
          <div className="eyebrow">{homeData.verifiedReviews.kicker}</div>
          <h2>{homeData.verifiedReviews.title}</h2>
          <p>{homeData.verifiedReviews.subtitle}</p>
        </div>
      </div>
      <div className="testimonial-layout">
        <aside className="rating-badge-card">
          <b>{homeData.verifiedReviews.averageRating}</b>
          <span className="stars-row">{homeData.verifiedReviews.stars}</span>
          <small>{homeData.verifiedReviews.ratingLabel}</small>
        </aside>
        <div className="review-cards-list">
          {homeData.verifiedReviews.reviews.map((review, i) => (
            <article className="review-item-card" key={i}>
              <p>“{review.quote}”</p>
              <div className="review-card-footer">
                <span className="review-label">{review.label}</span>
                <span className="review-verified">{review.verifiedTag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
