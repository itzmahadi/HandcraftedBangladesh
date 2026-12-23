import { useMemo, useState } from "react";
import { artisans, filterArtisans, categories } from "./lib/artisans.js";
import heroImage from "./assets/hero-artisans.jpg";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedArtisan, setSelectedArtisan] = useState(null);
  const [inquirySent, setInquirySent] = useState(false);
  const visibleArtisans = useMemo(() => filterArtisans(artisans, { query, category }), [query, category]);

  function openArtisan(artisan) {
    setSelectedArtisan(artisan);
    setInquirySent(false);
  }
  function closeArtisan() {
    setSelectedArtisan(null);
    setInquirySent(false);
  }
  function handleInquiry(event) {
    event.preventDefault();
    setInquirySent(true);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Handcrafted Bangladesh home">
          <span className="brand-mark">হ</span><span>Handcrafted <strong>Bangladesh</strong></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#discover">Discover</a><a href="#about">Our mission</a>
          <a className="nav-cta" href="#discover">Explore artisans <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> MADE BY HAND, ROOTED IN CULTURE</p>
            <h1>Every craft has a story. <em>Meet the hands</em> behind it.</h1>
            <p className="hero-description">Discover the makers, traditions and creativity shaping Bangladesh’s rich craft heritage.</p>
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
              <p className="eyebrow">THE PEOPLE BEHIND THE CRAFT</p><h2>Meet the artisans</h2>
              <p className="section-description">Explore makers and the crafts they keep alive.</p>
            </div>
            <span className="result-count" aria-live="polite">{visibleArtisans.length} {visibleArtisans.length === 1 ? "maker" : "makers"}</span>
          </div>
          <div className="directory-controls">
            <label className="search-box">
              <span aria-hidden="true">⌕</span><span className="sr-only">Search artisans</span>
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, craft or location" />
            </label>
            <div className="category-list" aria-label="Filter by craft category">
              {categories.map((item) => (
                <button className={category === item ? "category-chip active" : "category-chip"} key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
          </div>
          {visibleArtisans.length > 0 ? (
            <div className="artisan-grid">
              {visibleArtisans.map((artisan) => (
                <article className="artisan-card" key={artisan.id}>
                  <button className="artisan-card-action" type="button" onClick={() => openArtisan(artisan)} aria-label={`View sample profile for ${artisan.name}`}>
                    <div className="artisan-image">
                      <img src={artisan.image} alt={artisan.imageAlt} loading="lazy" />
                      <span className="craft-tag">{artisan.category}</span>
                    </div>
                    <div className="artisan-info">
                      <div className="artisan-location"><span aria-hidden="true">⌖</span> {artisan.location}</div>
                      <h3>{artisan.name}</h3><p>{artisan.description}</p>
                      <span className="maker-link">View sample profile <span aria-hidden="true">→</span></span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true">⌕</span><h3>No artisans found</h3>
              <p>Try another search or choose a different craft category.</p>
              <button type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>
            </div>
          )}
          <p className="demo-notice">Portfolio demo: artisan profiles and descriptions are illustrative sample content, not verified listings.</p>
        </section>

        <section className="mission-section" id="about">
          <div className="mission-symbol" aria-hidden="true">✳</div>
          <div><p className="eyebrow">OUR MISSION</p><h2>Keeping heritage in the hands of the next generation.</h2></div>
          <p>Handcrafted Bangladesh is a concept for connecting curious people with the makers, materials and stories behind traditional crafts.</p>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">হ</span><span>Handcrafted <strong>Bangladesh</strong></span></a>
        <span>Celebrating craft, creativity and culture.</span><a href="#home">Back to top ↑</a>
      </footer>

      {selectedArtisan && (
        <div className="profile-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeArtisan(); }}>
          <section className="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-title"
            onKeyDown={(event) => { if (event.key === "Escape") closeArtisan(); }} tabIndex={-1}>
            <button className="dialog-close" type="button" onClick={closeArtisan} aria-label="Close profile">×</button>
            <div className="profile-layout">
              <div className="profile-photo"><img src={selectedArtisan.image} alt={selectedArtisan.imageAlt} /></div>
              <div className="profile-content">
                <p className="eyebrow">ILLUSTRATIVE MAKER PROFILE · {selectedArtisan.category.toUpperCase()}</p>
                <h2 id="profile-title">{selectedArtisan.name}</h2>
                <p className="profile-location">⌖ {selectedArtisan.location}</p>
                <p className="profile-description">{selectedArtisan.description}</p>
                <div className="profile-note">This is fictional sample content created to demonstrate the profile experience. It does not represent a verified artisan or a real contact.</div>
                <div className="inquiry-heading"><h3>Try the inquiry form</h3><p>Preview the interaction without sending or storing any information.</p></div>
                {inquirySent ? (
                  <div className="inquiry-success" role="status">
                    <strong>Demo submitted successfully.</strong>
                    <span>No message was sent or saved. This is a local interface demonstration only.</span>
                    <button type="button" onClick={() => setInquirySent(false)}>Send another demo inquiry</button>
                  </div>
                ) : (
                  <form className="inquiry-form" onSubmit={handleInquiry}>
                    <label>Your name<input name="name" type="text" autoComplete="name" required maxLength={80} placeholder="Enter your name" /></label>
                    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={120} placeholder="you@example.com" /></label>
                    <label>Message<textarea name="message" required minLength={10} maxLength={500} rows={3} placeholder="What would you like to ask about this craft?" /></label>
                    <button className="primary-button inquiry-submit" type="submit">Preview demo submission <span aria-hidden="true">→</span></button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
export default App;
