# Coaching website

A multi-page website for health, fitness and sports coaching. It's plain HTML, CSS and JavaScript, with no build step, so it runs on GitHub Pages as-is.

## Pages
- `index.html`: Home, with the stopwatch walkthrough, service cards and the in-person vs online slider
- `services.html`: Services and a format comparison
- `tools.html`: Goal quiz, calculators (BMI, calories, heart-rate zones) and a sample workout builder
- `packages.html`: Packages, how coaching works and FAQ
- `about.html`: About the coach, philosophy and testimonials
- `contact.html`: The 3-step free consult form

## Add your details
1. Open `js/site.js` and fill in `SITE` (name, city, email, phone, social links). These show up on every page.
2. Change text with an orange dashed underline (class `ph`) in the HTML pages to your own words.
3. Replace the photos in `img/` with your own, keeping the same file names. The current ones are Unsplash stock images.
4. When everything is real, set `placeholders: false` in `js/site.js`.

## Receive consult requests by email
GitHub Pages can't send email, so the form needs a form service. Create a free form at formspree.io, copy its endpoint URL (like `https://formspree.io/f/abcdwxyz`) and paste it into `formEndpoint` in `js/site.js`.

## Publish with GitHub Pages
In the repository, open Settings → Pages, set Source to "Deploy from a branch", then choose `main` and `/ (root)`.
