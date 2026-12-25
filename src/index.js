
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Pest Hunter professional pest control services for homes and businesses.">
<title>Pest Hunter | Professional Pest Control</title>
<style>
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Arial,sans-serif;color:#19352a;background:#f7faf7}
header{background:#103d2b;color:white;padding:18px 7%;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:15px}
.logo{font-size:25px;font-weight:900;letter-spacing:1px}
.logo span{color:#a8e6b7}
nav{display:flex;gap:22px;flex-wrap:wrap}
nav a{color:white;text-decoration:none;font-size:14px;font-weight:bold}
nav a:hover{color:#a8e6b7}
.hero{padding:85px 7%;background:linear-gradient(120deg,#103d2b,#176b46);color:white}
.hero-content{max-width:850px}
.tag{color:#b9efc7;font-weight:bold;letter-spacing:2px;font-size:13px}
.hero h1{font-size:clamp(38px,6vw,65px);line-height:1.1;margin:18px 0}
.hero p{font-size:18px;line-height:1.7;color:#e2eee6;max-width:650px}
.btn{display:inline-block;padding:15px 24px;border-radius:7px;text-decoration:none;font-weight:bold;margin:12px 8px 0 0}
.primary{background:#a8e6b7;color:#103d2b}
.secondary{border:1px solid white;color:white}
section{padding:65px 7%}
.section-title{text-align:center;margin-bottom:35px}
.section-title h2{font-size:34px;color:#12432e;margin-bottom:10px}
.section-title p{color:#64776c}
.services{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:22px;max-width:1150px;margin:auto}
.service{background:white;padding:27px;border-radius:13px;border:1px solid #e5eee7;box-shadow:0 5px 20px #153b2110;transition:.2s}
.service:hover{transform:translateY(-5px);box-shadow:0 10px 25px #153b2120}
.service-icon{font-size:35px}
.service h3{color:#155535;font-size:20px}
.service p{color:#65746a;line-height:1.6;min-height:48px}
.price{font-weight:bold;color:#16834a;font-size:18px}
.loading{text-align:center;padding:35px;color:#54715e}
.error{text-align:center;color:#a33;padding:20px}
.about{background:#eaf4ec;text-align:center}
.about p{max-width:750px;margin:auto;line-height:1.8;color:#50665a}
.contact{text-align:center;background:white}
.contact-box{max-width:700px;margin:auto;background:#103d2b;color:white;padding:38px 20px;border-radius:15px}
footer{background:#0b2e20;color:#dce9df;text-align:center;padding:28px 15px;line-height:1.8}
@media(max-width:600px){
header{justify-content:center;text-align:center}
nav{justify-content:center;gap:14px}
.hero{padding:65px 6%}
section{padding:50px 6%}
.section-title h2{font-size:28px}
}
</style>
</head>
<body>

<header>
<div class="logo">PEST <span>HUNTER</span></div>
<nav>
<a href="#home">Home</a>
<a href="#services">Services</a>
<a href="#about">About</a>
<a href="#contact">Contact</a>
</nav>
</header>

<main>
<div class="hero" id="home">
<div class="hero-content">
<div class="tag">PROFESSIONAL PEST CONTROL SERVICES</div>
<h1>Protect Your Home.<br>Protect Your Family.</h1>
<p>Reliable pest management solutions for homes and businesses. Get professional assistance from Pest Hunter.</p>
<a class="btn primary" href="tel:+919625888034">☎ Call Now</a>
<a class="btn secondary" href="https://wa.me/919625888034">WhatsApp Us</a>
</div>
</div>

<section id="services">
<div class="section-title">
<h2>Our Professional Services</h2>
<p>Explore our pest control solutions and choose the service you need.</p>
</div>
<div class="services" id="service-list">
<div class="loading">Loading services...</div>
</div>
</section>

<section class="about" id="about">
<div class="section-title">
<h2>About Pest Hunter</h2>
</div>
<p>Pest Hunter Pest Control Services is committed to helping protect homes and businesses with professional pest management solutions. We aim to provide reliable service and a safer environment for our customers.</p>
</section>

<section class="contact" id="contact">
<div class="contact-box">
<h2>Need Pest Control Assistance?</h2>
<p>Contact Pest Hunter to discuss your service requirements.</p>
<a class="btn primary" href="tel:+919625888034">Call +91 9625888034</a>
<a class="btn secondary" href="https://wa.me/919625888034">Chat on WhatsApp</a>
</div>
</section>
</main>

<footer>
<strong>PEST HUNTER</strong>
<p>Professional Pest Control Services</p>
<p>© 2026 Pest Hunter. All rights reserved.</p>
</footer>

<script>
const icons = {
"General Pest Control":"🏠",
"Termite Control":"🛡️",
"Cockroach Control":"🪳",
"Bed Bug Treatment":"🛏️",
"Rodent Control":"🐀",
"Mosquito Control":"🦟"
};

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;",
    '"':"&quot;", "'":"&#39;"
  })[char]);
}

async function loadServices() {
  const container = document.getElementById("service-list");
  try {
    const response = await fetch("/api/services");
    if (!response.ok) throw new Error("Services could not be loaded");
    const services = await response.json();

    if (!Array.isArray(services) || services.length === 0) {
      container.innerHTML = '<p class="loading">No services available right now.</p>';
      return;
    }

    container.innerHTML = services.map(service => {
      const name = safe(service.name);
      const description = safe(service.description || "Professional pest control service.");
      const price = safe(service.price || "Contact us for price");
      const icon = icons[service.name] || "🌿";

      return `
        <article class="service">
          <div class="service-icon">${icon}</div>
          <h3>${name}</h3>
          <p>${description}</p>
          <div class="price">${price}</div>
          <a class="btn primary" href="https://wa.me/919625888034?text=${encodeURIComponent("I am interested in " + service.name)}">Book Now</a>
        </article>`;
    }).join("");
  } catch (error) {
    container.innerHTML = '<p class="error">Unable to load services. Please try again later.</p>';
  }
}

loadServices();
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/api/services") {
      try {
        const { results } = await env.DB.prepare(
          "SELECT * FROM services ORDER BY id"
        ).all();

        return Response.json(results);
      } catch (error) {
        return Response.json(
          { error: "Database not ready" },
          { status: 500 }
        );
      }
    }

    if (request.method === "GET" && url.pathname === "/api/health") {
      return Response.json({ status: "Pest Hunter API running" });
    }

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Cache-Control": "no-cache"
        }
      });
    }

    return new Response("Not Found", { status: 404 });
  }
};
