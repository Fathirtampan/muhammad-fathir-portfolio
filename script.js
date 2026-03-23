const form = document.querySelector(".contact-form");
const note = document.querySelector("#form-note");

if (form && note) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    note.textContent = "Pesan berhasil dikirim. Terima kasih sudah menghubungi Muhammad Fathir.";
    form.reset();
  });
}
