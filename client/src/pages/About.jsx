import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export default function About() {
  return (
    <main className="page-shell">
      <section className="about-hero">
        <div className="about-hero-image" />
        <div className="about-hero-copy">
          <span className="eyebrow light">THE WORLD OF RASAYE</span>
          <h1>
            The art of fragrance.
            <br />
            <em>The essence of memories.</em>
          </h1>
          <p>
            More than a scent. An emotion, a memory, an expression of
            individuality.
          </p>
        </div>
      </section>
      <section className="about-story section-pad">
        <span className="eyebrow">OUR STORY</span>
        <h2>
          Every fragrance
          <br />
          has a <em>story to tell.</em>
        </h2>
        <p>
          At RASAYE, we believe that a fragrance is more than just a scent —
          it's an emotion, a memory, and an expression of individuality.
        </p>
        <p>
          Rooted in the timeless heritage of traditional perfumery and inspired
          by the evolving world of modern fragrances, RASAYE brings together the
          beauty of tradition and the creativity of innovation.
        </p>
        <p>
          Our journey is driven by a simple belief: every fragrance has a story
          to tell. From the freshness of nature to the warmth of traditional
          aromas, we seek inspiration in the little things that make life
          memorable.
        </p>
      </section>
      <section className="values-grid">
        <article>
          <span>01 /</span>
          <h3>Our Philosophy</h3>
          <p>
            We believe in creating fragrances that connect with emotions, awaken
            memories, and leave a lasting impression. Every fragrance represents
            a balance of creativity, character, and craftsmanship.
          </p>
        </article>
        <article>
          <span>02 /</span>
          <h3>Our Vision</h3>
          <p>
            To bring the art of perfumery closer to a new generation while
            preserving the timeless charm of traditional fragrances. A name that
            represents originality, elegance and connection.
          </p>
        </article>
        <article>
          <span>03 /</span>
          <h3>Our Promise</h3>
          <p>
            We are committed to exploring unique fragrance experiences that
            reflect individuality, creativity, and timeless elegance.
          </p>
        </article>
      </section>
      <section className="about-end">
        <span className="eyebrow light">A PART OF YOUR STORY</span>
        <h2>
          RASAYE — Not just a fragrance,
          <br />
          <em>it's a feeling.</em>
        </h2>
        <Link to="/products" className="button button-light">
          Explore fragrances <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
