/* ===================================
   ABASS AUTO MECHANIC
   PREMIUM AUTOMOTIVE DESIGN
=================================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Inter', Arial, sans-serif;
    background: #05080e;
    color: white;
    line-height: 1.7;
    overflow-x: hidden;
}

a {
    text-decoration: none;
}

section {
    scroll-margin-top: 90px;
}

:root {
    --blue: #00aaff;
    --blue-light: #38c5ff;
    --dark: #05080e;
    --card: #0c1420;
    --text: #aab8ca;
}


/* DEMO NOTICE */

.demo-notice {
    background: #00aaff;
    color: #00111f;
    text-align: center;
    padding: 8px;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 2px;
}


/* HEADER */

header {
    position: sticky;
    top: 0;
    z-index: 1000;
    background: rgba(5, 8, 14, 0.96);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid #ffffff15;

    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 20px 8%;
}

.logo,
.footer-logo {
    color: white;
    font-size: 23px;
    font-weight: 900;
    letter-spacing: -1px;
}

.logo span,
.footer-logo span {
    color: var(--blue);
}

nav {
    display: flex;
    align-items: center;
    gap: 30px;
}

nav a {
    color: #c0cad8;
    font-size: 13px;
    font-weight: 600;
    transition: 0.3s;
}

nav a:hover {
    color: var(--blue);
}

.nav-button {
    background: var(--blue);
    color: #00111f;
    padding: 11px 20px;
    border-radius: 5px;
}

.nav-button:hover {
    background: white;
    color: black;
}

.menu-toggle {
    display: block;
    background: transparent;
    border: none;
    color: white;
    font-size: 27px;
    cursor: pointer;
}


/* HERO */

.hero {
    min-height: 650px;
    position: relative;

    display: flex;
    align-items: center;

    padding: 100px 8%;

    background:
        radial-gradient(circle at 80% 30%, #06365d 0%, transparent 35%),
        radial-gradient(circle at 20% 80%, #09213b 0%, transparent 40%),
        linear-gradient(135deg, #05080e, #0a1728, #02050a);

    overflow: hidden;
}

.hero::before {
    content: "";
    position: absolute;
    width: 500px;
    height: 500px;
    border: 1px solid #00aaff25;
    border-radius: 50%;
    right: -100px;
    top: 80px;
    box-shadow: 0 0 100px #008cff20;
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background:
        linear-gradient(90deg, #05080e 20%, transparent 100%);
}

.hero-content {
    position: relative;
    z-index: 2;
    max-width: 800px;
}

.eyebrow {
    color: var(--blue);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 4px;
    margin-bottom: 20px;
}

.hero h1 {
    font-size: clamp(40px, 7vw, 75px);
    font-weight: 900;
    line-height: 1.12;
    letter-spacing: -3px;
    max-width: 800px;
}

.hero h1 span,
.section-heading h2 span,
.contact h2 span {
    display: block;
    color: var(--blue);
    text-shadow: 0 0 25px #008cff55;
}

.hero-description {
    color: #aebed1;
    max-width: 600px;
    margin-top: 25px;
    font-size: 15px;
}

.hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-top: 35px;
}

.btn-primary,
.btn-outline {
    display: inline-block;
    padding: 15px 25px;
    border-radius: 5px;
    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
    transition: 0.3s;
}

.btn-primary {
    background: linear-gradient(135deg, #008cff, #38c5ff);
    color: #00111f;
    border: none;
}

.btn-primary:hover {
    transform: translateY(-5px);
    box-shadow: 0 0 30px #00aaff66;
}

.btn-outline {
    color: white;
    border: 1px solid #00aaff;
}

.btn-outline:hover {
    background: #00aaff22;
    transform: translateY(-5px);
}

.hero-bottom {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    margin-top: 65px;
    color: #8295ac;
    font-size: 10px;
    letter-spacing: 3px;
    font-weight: bold;
}

.hero-number {
    position: absolute;
    right: 8%;
    bottom: 40px;
    font-size: 100px;
    font-weight: 900;
    color: #ffffff08;
}


/* GENERAL SECTIONS */

.section-padding {
    padding: 100px 8%;
}

.section-heading {
    text-align: center;
    max-width: 700px;
    margin: 0 auto 60px;
}

.section-heading h2,
.contact h2 {
    font-size: clamp(30px, 5vw, 48px);
    line-height: 1.2;
    font-weight: 900;
    letter-spacing: -1px;
}

.section-heading > p:last-child {
    color: var(--text);
    margin-top: 15px;
}


/* ABOUT */

.about {
    background: #080e18;
}

.about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
}

.about-visual {
    min-height: 350px;
    border-radius: 15px;
    background:
        radial-gradient(circle, #0873ae55, transparent 60%),
        linear-gradient(135deg, #101f32, #050b14);

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    border: 1px solid #00aaff33;
}

.about-icon {
    font-size: 100px;
    color: var(--blue);
    text-shadow: 0 0 40px #00aaff88;
}

.about-visual p {
    color: var(--blue);
    letter-spacing: 5px;
    font-size: 11px;
    margin-top: 20px;
}

.about-visual h3 {
    font-size: 20px;
    margin-top: 10px;
}

.about-text h3 {
    font-size: 35px;
    line-height: 1.3;
    margin-bottom: 20px;
}

.about-text > p:not(.eyebrow) {
    color: var(--text);
    margin-bottom: 15px;
}

.text-link {
    display: inline-block;
    color: var(--blue);
    margin-top: 20px;
    font-weight: bold;
}


/* SERVICES */

.services {
    background: #05080e;
}

.services-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
}

.service-card {
    position: relative;
    background: linear-gradient(145deg, #101d2d, #080f19);
    border: 1px solid #ffffff12;
    border-radius: 12px;
    padding: 35px;
    transition: 0.4s;
}

.service-card:hover {
    transform: translateY(-8px);
    border-color: var(--blue);
    box-shadow: 0 10px 35px #008cff20;
}

.service-icon {
    color: var(--blue);
    font-size: 40px;
    margin-bottom: 20px;
}

.service-number {
    position: absolute;
    right: 25px;
    top: 25px;
    color: #ffffff30;
    font-size: 14px;
}

.service-card h3 {
    font-size: 21px;
    margin-bottom: 12px;
}

.service-card p {
    color: var(--text);
    font-size: 14px;
}


/* WHY CHOOSE US */

.why {
    background: #080e18;
}

.why-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.why-card {
    padding: 35px;
    background: #0e1928;
    border: 1px solid #ffffff12;
    border-radius: 10px;
    transition: 0.3s;
}

.why-card:hover {
    border-color: var(--blue);
    transform: translateY(-7px);
}

.why-card span {
    color: var(--blue);
    font-size: 35px;
    font-weight: 900;
}

.why-card h3 {
    margin: 15px 0;
}

.why-card p {
    color: var(--text);
    font-size: 14px;
}


/* GALLERY */

.gallery {
    background: #05080e;
}

.gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.gallery-item {
    min-height: 260px;
    padding: 25px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    overflow: hidden;
    position: relative;
    transition: 0.4s;
}

.gallery-item:hover {
    transform: translateY(-8px);
}

.gallery-one {
    background:
        radial-gradient(circle at 70% 30%, #008cff88, transparent 40%),
        linear-gradient(135deg, #101e30, #06101d);
}

.gallery-two {
    background:
        radial-gradient(circle at 70% 30%, #444e5c, transparent 40%),
        linear-gradient(135deg, #252d39, #090d14);
}

.gallery-three {
    background:
        radial-gradient(circle at 70% 30%, #0879aa88, transparent 40%),
        linear-gradient(135deg, #10283a, #050a12);
}

.gallery-item span {
    color: var(--blue-light);
    font-size: 10px;
    letter-spacing: 3px;
}

.gallery-item h3 {
    font-size: 20px;
    margin-top: 10px;
}

.gallery-note {
    text-align: center;
    color: #77869a;
    font-size: 11px;
    margin-top: 25px;
}


/* CONTACT */

.contact {
    background:
        radial-gradient(circle at 50% 0%, #06416c55, transparent 55%),
        #080e18;
}

.contact-container {
    max-width: 700px;
    margin: auto;
    text-align: center;
}

.contact-container > p:not(.eyebrow) {
    color: var(--text);
    margin: 20px 0 35px;
}

#contactForm {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

#contactForm input,
#contactForm select,
#contactForm textarea {
    width: 100%;
    padding: 17px;
    background: #101d2d;
    border: 1px solid #ffffff20;
    border-radius: 6px;
    color: white;
    font-family: inherit;
    outline: none;
}

#contactForm input:focus,
#contactForm select:focus,
#contactForm textarea:focus {
    border-color: var(--blue);
}

#contactForm select option {
    background: #101d2d;
}

#contactForm textarea {
    resize: vertical;
}

.submit-button {
    width: 100%;
}

.form-note {
    color: #71839a !important;
    font-size: 11px;
    margin-top: 20px !important;
}


/* FOOTER */

footer {
    background: #02050a;
    border-top: 1px solid #00aaff33;
    padding: 55px 8%;
    text-align: center;
}

.footer-logo {
    display: inline-block;
}

footer > p {
    color: var(--text);
    font-size: 13px;
    margin-top: 12px;
}

.footer-links {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 25px;
    margin: 30px 0;
}

.footer-links a {
    color: #aab8ca;
    font-size: 12px;
}

.footer-links a:hover {
    color: var(--blue);
}

.copyright {
    border-top: 1px solid #ffffff15;
    padding-top: 25px;
}

.credit strong {
    color: var(--blue);
}


/* WHATSAPP */

.whatsapp-float {
    position: fixed;
    right: 22px;
    bottom: 22px;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: #25d366;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 17px;
    font-weight: 900;
    z-index: 999;
    box-shadow: 0 0 25px #25d36655;
    transition: 0.3s;
}

.whatsapp-float:hover {
    transform: scale(1.1);
}


/* SCROLL ANIMATIONS */

.reveal {
    opacity: 0;
    transform: translateY(35px);
    transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}


/* MOBILE RESPONSIVENESS */

@media screen and (max-width: 800px) {

    header {
        padding: 17px 5%;
    }

    .menu-toggle {
        display: block;
    }

    nav {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: #080e18;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        padding: 15px 25px;
        border-bottom: 1px solid #00aaff33;
    }

    nav.active {
        display: flex;
    }

    nav a {
        padding: 14px 5px;
    }

    .nav-button {
        text-align: center;
        margin-top: 10px;
    }

    .hero {
        min-height: 600px;
        padding: 80px 6%;
    }

    .hero h1 {
        letter-spacing: -2px;
    }

    .about-grid {
        grid-template-columns: 1fr;
        gap: 35px;
    }

    .services-grid {
        grid-template-columns: 1fr;
    }

    .why-grid {
        grid-template-columns: 1fr;
    }

    .gallery-grid {
        grid-template-columns: 1fr;
    }

    .section-padding {
        padding: 75px 6%;
    }

    .hero-number {
        font-size: 60px;
    }
}


@media screen and (max-width: 450px) {

    .hero h1 {
        font-size: 40px;
    }

    .hero-buttons {
        flex-direction: column;
    }

    .hero-buttons a {
        text-align: center;
    }

    .hero-bottom {
        gap: 15px;
        font-size: 8px;
    }

    .about-visual {
        min-height: 260px;
    }

    .about-text h3 {
        font-size: 28px;
    }

}.reveal {
    opacity: 1 !important;
    transform: none !important;
    visibility: visible !important;
}/* AUTOMOTIVE GALLERY IMAGES */

.gallery-item {
    position: relative;
    overflow: hidden;
    min-height: 300px;
    border-radius: 15px;
}

.gallery-item img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
}

.gallery-item:hover img {
    transform: scale(1.08);
}

.gallery-caption {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 25px 20px;
    color: white;
    background: linear-gradient(
        transparent,
        rgba(0, 0, 0, 0.95)
    );
}

.gallery-caption span {
    color: #00aaff;
    font-size: 12px;
    font-weight: bold;
}

.gallery-caption h3 {
    margin-top: 8px;
    font-size: 19px;
}

@media (max-width: 600px) {
    .gallery-item img {
        height: 250px;
    }
}
