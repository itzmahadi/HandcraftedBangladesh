import { useMemo, useState } from "react";
import { artisans, filterArtisans, categories } from "./lib/artisans.js";
import heroImage from "./assets/hero-artisans.jpg";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const visibleArtisans = useMemo(
    () => filterArtisans(artisans, { query, category }),
    [query, category],
  );

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Handcrafted Bangladesh home">
          <span className="brand-mark">হ</span>
          <span>Handcrafted <strong>Bangladesh</strong></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#discover">Discover</a>
          <a href="#about">Our mission</a>
          <a className="nav-cta" href="#discover">Explore artisans <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> MADE BY HAND, ROOTED IN CULTURE</p>
            <h1>Every craft has a story. <em>Meet the hands</em> behind it.</h1>
            <p className="hero-description">
              Discover the makers, traditions and creativity shaping Bangladesh’s rich craft heritage.
            </p>
            <a className="primary-button" href="#discover">Discover local artisans <span aria-hidden="true">→</span></a>
            <div className="hero-note"><span className="note-line" /> A growing directory celebrating local creativity</div>
          </div>
          <div className="hero-image-wrap">
            <img src={heroImage} alt="Traditional handmade crafts and artisan work" />
            <div className="image-caption"><span>CRAFTED WITH CARE</span><strong>Tradition, carried forward.</strong></div>
          </div>
          <div className="hero-decoration" aria-hidden="true">✳</div>
        </section>

        <section className="discover-section" id="discover">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE PEOPLE BEHIND THE CRAFT</p>
              <h2>Meet the artisans</h2>
              <p className="section-description">Explore makers and the crafts they keep alive.</p>
            </div>
            <span className="result-count">{visibleArtisans.length} {visibleArtisans.length === 1 ? "maker" : "makers"}</span>
          </div>

          <div className="directory-controls">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <span className="sr-only">Search artisans</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, craft or location"
              />
            </label>
            <div className="category-list" aria-label="Filter by craft category">
              {categories.map((item) => (
                <button
                  className={category === item ? "category-chip active" : "category-chip"}
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {visibleArtisans.length > 0 ? (
            <div className="artisan-grid">
              {visibleArtisans.map((artisan) => (
                <article className="artisan-card" key={artisan.id}>
                  <div className="artisan-image">
                    <img src={artisan.image} alt={artisan.imageAlt} loading="lazy" />
                    <span className="craft-tag">{artisan.category}</span>
                  </div>
                  <div className="artisan-info">
                    <div className="artisan-location"><span aria-hidden="true">⌖</span> {artisan.location}</div>
                    <h3>{artisan.name}</h3>
                    <p>{artisan.description}</p>
                    <span className="maker-link">Explore craft <span aria-hidden="true">→</span></span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true">⌕</span>
              <h3>No artisans found</h3>
              <p>Try another search or choose a different craft category.</p>
              <button type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>
            </div>
          )}
          <p className="demo-notice">Portfolio demo: artisan profiles and descriptions are illustrative sample content, not verified listings.</p>
        </section>

        <section className="mission-section" id="about">
          <div className="mission-symbol" aria-hidden="true">✳</div>
          <div>
            <p className="eyebrow">OUR MISSION</p>
            <h2>Keeping heritage in the hands of the next generation.</h2>
          </div>
          <p>Handcrafted Bangladesh is a concept for connecting curious people with the makers, materials and stories behind traditional crafts.</p>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">হ</span><span>Handcrafted <strong>Bangladesh</strong></span></a>
        <span>Celebrating craft, creativity and culture.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
