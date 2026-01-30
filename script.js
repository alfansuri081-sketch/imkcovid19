// Fungsi Animasi Angka yang dioptimalkan untuk angka besar
function animateValue(id, start, end, duration) {
  let obj = document.getElementById(id);
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    let progress = Math.min((timestamp - startTime) / duration, 1);
    let value = Math.floor(progress * (end - start) + start);
    obj.textContent = value.toLocaleString("id-ID");
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }
  window.requestAnimationFrame(step);
}

// Data mendekati statistik Kementerian Kesehatan RI (Kumulatif)
// Positif: ~6.813.000 | Sembuh: ~6.647.000 | Meninggal: ~161.000
animateValue("positif", 0, 6813271, 2000);
animateValue("sembuh", 0, 6647104, 2000);
animateValue("meninggal", 0, 161918, 2000);

// FAQ toggle
function toggleFAQ(el) {
  let p = el.querySelector("p");
  p.style.display = p.style.display === "block" ? "none" : "block";
}