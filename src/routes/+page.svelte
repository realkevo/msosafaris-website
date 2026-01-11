<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Welcome to Msosafaris – Discover Kenya with unforgettable safaris, beach holidays, and cultural tours." />
  <meta name="keywords" content="Msosafaris, Kenya Tourism, Safari, Maasai Mara, Diani Beach" />
  <meta name="author" content="Msosafaris" />

  <title>Welcome to Msosafaris</title>

  <style>
    :root {
      --savanna-gold: #d4a373;
      --savanna-brown: #6b4f3f;
      --savanna-green: #4f6f52;
      --savanna-sky: #fefae0;
      --dark: #2b2b2b;
      --light: #ffffff;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: var(--dark);
      background-color: var(--savanna-sky);
      line-height: 1.6;
    }

    a { text-decoration: none; color: inherit; }
    img { max-width: 100%; display: block; }

    /* ---------- NAVBAR ---------- */
    header {
      background: rgba(43, 43, 43, 0.9);
      position: fixed;
      width: 100%;
      top: 0;
      z-index: 1000;
    }

    .nav {
      max-width: 1200px;
      margin: auto;
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: var(--light);
    }

    .nav h1 {
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .nav ul { display: flex; gap: 1.5rem; list-style: none; }
    .nav ul li a:hover { color: var(--savanna-gold); }
    .menu-toggle { display: none; font-size: 1.8rem; cursor: pointer; }

    /* ---------- HERO ---------- */
    .hero {
      min-height: 100vh;
      padding-top: 80px;
      background:
        linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)),
        url("https://images.unsplash.com/photo-1547471080-7cc2caa01a7e") center/cover no-repeat;
      display: flex;
      align-items: center;
      color: var(--light);
      text-align: center;
      flex-direction: column;
      justify-content: center;
    }

    .hero h2 {
      font-size: clamp(2.2rem, 5vw, 4rem);
      margin-bottom: 0.5rem;
    }

    .hero .tagline {
      font-size: clamp(1.2rem, 3vw, 1.8rem);
      color: var(--savanna-gold);
      margin-bottom: 1rem;
      font-weight: bold;
    }

    .hero p {
      max-width: 700px;
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    .btn {
      display: inline-block;
      padding: 0.75rem 1.5rem;
      background: var(--savanna-gold);
      color: var(--dark);
      border-radius: 4px;
      font-weight: bold;
      transition: background 0.3s ease, transform 0.2s ease;
    }

    .btn:hover {
      background: #c28b5c;
      transform: translateY(-2px);
    }

    /* ---------- SECTIONS ---------- */
    section { padding: 4rem 1.5rem; max-width: 1200px; margin: auto; }
    section h3 {
      text-align: center;
      margin-bottom: 3rem;
      font-size: clamp(1.6rem, 3vw, 2rem);
      color: var(--savanna-brown);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 2rem;
    }

    .card {
      background: var(--light);
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 10px 25px rgba(0,0,0,0.08);
      transition: transform 0.3s ease;
    }

    .card:hover { transform: translateY(-6px); }
    .card img { height: 200px; object-fit: cover; }
    .card-body { padding: 1.5rem; }
    .card-body h4 { margin-bottom: 0.5rem; color: var(--savanna-green); }

    .why {
      background: var(--savanna-green);
      color: var(--light);
      border-radius: 10px;
    }

    .why ul { list-style: none; max-width: 800px; margin: auto; }
    .why ul li { padding: 0.75rem 0; font-size: 1.05rem; }

    .testimonial { font-style: italic; text-align: center; max-width: 700px; margin: auto; }
    .testimonial span { display: block; margin-top: 1rem; font-weight: bold; color: var(--savanna-brown); }

    .cta {
      text-align: center;
      background: var(--savanna-brown);
      color: var(--light);
      border-radius: 10px;
    }

    .cta h3 { color: var(--light); }

    footer {
      background: #1f1f1f;
      color: #ccc;
      text-align: center;
      padding: 2rem 1rem;
      font-size: 0.9rem;
    }

    /* ---------- MOBILE ---------- */
    @media (max-width: 768px) {
      .nav ul {
        position: absolute;
        top: 70px;
        right: 0;
        background: #2b2b2b;
        width: 100%;
        flex-direction: column;
        display: none;
        padding: 1rem 0;
      }
      .nav ul.show { display: flex; }
      .menu-toggle { display: block; }
    }
  </style>
</head>

<body>

<header>
  <nav class="nav">
    <h1>Msosafaris</h1>
    <div class="menu-toggle" onclick="toggleMenu()">☰</div>
    <ul id="menu">
      <li><a href="#experiences">Experiences</a></li>
      <li><a href="#packages">Packages</a></li>
      <li><a href="#about">Why Kenya</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>

<section class="hero">
  <div class="hero-content">
    <h2>Welcome to Msosafaris</h2>
    <div class="tagline">Explore with us</div>
    <p>
      Explore Kenya’s breathtaking savannas, iconic wildlife, vibrant cultures,
      and pristine beaches with expertly guided tours.
    </p>
    <a href="#packages" class="btn">Explore Safaris</a>
  </div>
</section>

<section id="experiences">
  <h3>Top Experiences</h3>
  <div class="grid">
    <div class="card">
      <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" alt="Safari">
      <div class="card-body">
        <h4>Wildlife Safaris</h4>
        <p>See the Big Five in world-renowned national parks.</p>
      </div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea" alt="Beach">
      <div class="card-body">
        <h4>Beach Holidays</h4>
        <p>Relax on Kenya’s beautiful Indian Ocean coastline.</p>
      </div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1544735716-37a5b5e7c1a4" alt="Culture">
      <div class="card-body">
        <h4>Cultural Tours</h4>
        <p>Experience Kenya’s rich traditions and communities.</p>
      </div>
    </div>
  </div>
</section>

<section id="about" class="why">
  <h3>Why Visit Kenya?</h3>
  <ul>
    <li>🦁 World-famous wildlife & the Great Migration</li>
    <li>🌍 Diverse landscapes and climates</li>
    <li>🤝 Friendly people and vibrant cultures</li>
    <li>☀️ Perfect destination all year round</li>
  </ul>
</section>

<section id="packages">
  <h3>Popular Safari Packages</h3>
  <div class="grid">
    <div class="card"><div class="card-body"><h4>3-Day Maasai Mara</h4><p>Ideal short safari adventure.</p></div></div>
    <div class="card"><div class="card-body"><h4>7-Day Explorer Tour</h4><p>Mara, Amboseli & Lake Nakuru.</p></div></div>
    <div class="card"><div class="card-body"><h4>Safari & Beach</h4><p>Wildlife + coastal relaxation.</p></div></div>
  </div>
</section>

<section id="contact" class="cta">
  <h3>Plan Your Adventure Today</h3>
  <p>Let Msosafaris craft your perfect Kenyan journey.</p><br>
  <a href="mailto:info@msosafaris.com" class="btn">Book Now</a>
</section>

<footer>
  <p>© 2026 Msosafaris. All rights reserved.</p>
</footer>

<script>
  function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
  }
</script>

</body>
</html>
