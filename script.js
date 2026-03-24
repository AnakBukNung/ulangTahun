function openBook() {
  document.getElementById("start-screen").classList.add("hidden");

  const book = document.getElementById("book-screen");
  book.classList.remove("hidden");
  book.classList.add("show");
}
let current = 0;
const papers = document.querySelectorAll(".paper");

function nextPage() {
  if (current < papers.length) {
    papers[current].classList.add("flipped");
    current++;
  }
}

function prevPage() {
  if (current > 0) {
    current--;
    papers[current].classList.remove("flipped");
  }
}

function openBook() {
  // Sembunyikan start screen
  document.getElementById("start-screen").classList.add("hidden");

  // Tampilkan book screen
  const book = document.getElementById("book-screen");
  book.classList.remove("hidden");
  book.classList.add("show");

  // Play musik setelah user klik
  const music = document.getElementById("birthday-music");
  music.play().catch(() => {
    console.log("Autoplay diblokir, klik tombol untuk mainkan musik.");
  });
}