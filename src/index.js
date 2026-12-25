
const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pest Hunter | Professional Pest Control</title>
<meta name="description" content="Professional pest control for homes and businesses.">
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;color:#173b2b;background:#f5f8f5}
header{background:#103d2b;color:white;padding:20px 6%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px}
.logo{font-size:25px;font-weight:bold}
.logo span{color:#a8e6b7}
nav{display:flex;gap:18px;flex-wrap:wrap}
nav a{color:white;text-decoration:none;font-weight:bold}
.hero{padding:85px 7%;background:linear-gradient(120deg,#103d2b,#218653);color:white}
.hero h1{font-size:clamp(36px,6vw,62px);max-width:750px;margin:15px 0}
.hero p{font-size:18px;line-height:1.7;max-width:650px}
.btn{display:inline-block;padding:14px 22px;margin:10px 8px 0 0;border-radius:7px;text-decoration:none;font-weight:bold}
.green{background:#a8e6b7;color:#103d2b}
.white{border:1px solid white;color:white}
section{padding:60px 7%}
.heading{text-align:center;margin-bottom:35px}
.heading h2{font-size:32px;color:#155535}
.services{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px}
.card{background:white;padding:25px;border-radius:12px;box-shadow:0 4px 18px #0001}
.card h3{color:#176b46}
.card p{color:#64746a;line-height:1.6}
.price{font-weight:bold;color:#16834a}
.about{text-align:center;background:#eaf4ec}
.about p{max-width:750px;margin:auto;line-height:1.8}
.contact{text-align:center;background:white}
.contact-box{background:#103d2b;color:white;padding:35px;border-radius:14px;max-width:700px;margin:auto}
footer{text-align:center;background:#0b2e20;color:white;padding:25px}
.loading{text-align:center;padding:30px}
@media(max-width:600px){
header{justify-content:center}
nav{justify-content:center}
.hero{padding:60px 6%}
section{padding:45px 6%}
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
<div>PROFESSIONAL PEST CONTROL SERVICES</div>
<h1>Protect Your Home. Protect Your Family.</h1>
<p>Reliable pest management solutions for homes and businesses. Contact Pest Hunter for professional assistance.</p>
<a class="btn green" href="tel:+919625888034">Call Now</a>
<a class="btn white" href="https://wa.me/919625888034">WhatsApp Us</a>
</div>

<section id="services">
<div class="heading">
<h2>Our Professional Services</h2>
<p>Explore our pest control solutions.</p>
</div>
<div class="services" id="service-list">
<div class="loading">Loading services...</div>
</div>
</section>

<section class="about" id="about">
<div class="heading"><h2>About Pest Hunter</h2></div>
<p>We provide professional pest management solutions for homes and businesses, helping customers maintain a cleaner and safer environment.</p>
</section>

<section class="contact" id="contact">
<div class="contact-box">
<h2>Need Pest Control Assistance?</h2>
<p>Contact our team today.</p>
<a class="btn green" href="tel:+919625888034">Call +91 9625888034</a>
<a class="btn white" href="https://wa.me/919625888034">WhatsApp</a>
</div>
</section>
</main>

<footer>
<strong>PEST HUNTER</strong>
<p>Professional Pest Control Services</p>
<p>© 2026 Pest Hunter. All rights reserved.</p>
</footer>

<script>
async function loadServices(){
const box=document.getElementById("service-list");
try{
const response=await fetch("/api/services");
if(!response.ok)throw new Error("API error");
const data=await response.json();
if(!Array.isArray(data)||data.length===0){
box.innerHTML="<p>No services available.</p>";
return;
}
box.innerHTML=data.map(s=>{
const name=String(s.name||"Service").replace(/[&<>"']/g,"");
const desc=String(s.description||"Professional pest control service.").replace(/[&<>"']/g,"");
const price=String(s.price||"Contact for price").replace(/[&<>"']/g,"");
return "<article class='card'><h3>"+name+"</h3><p>"+desc+"</p><div class='price'>"+price+"</div><a class='btn green' href='https://wa.me/919625888034'>Book Now</a></article>";
}).join("");
}catch(error){
box.innerHTML="<p>Services could not be loaded. Please contact us.</p>";
}
}
loadServices();
</script>
</body>
</html>`;

export default {
async fetch(request, env) {
const url = new URL(request.url);

if (request.method === "GET" && url.pathname === "/api/health") {
return Response.json({status:"Pest Hunter API running"});
}

if (request.method === "GET" && url.pathname === "/api/services") {
try {
const {results} = await env.DB.prepare(
"SELECT * FROM services ORDER BY id"
).all();
return Response.json(results);
} catch (error) {
return Response.json({error:"Database not ready"},{status:500});
}
}

if (request.method === "GET" && url.pathname === "/") {
return new Response(page,{
headers:{"Content-Type":"text/html; charset=UTF-8"}
});
}

return new Response("Not Found",{status:404});
}
};
