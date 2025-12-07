// LOAD ANIMASI SLIDE
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.body.classList.add("loaded");
  }, 50);
});

// SLIDE TRANSITION SAAT PINDAH HALAMAN
document.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", e => {
    const link = a.getAttribute("href");
    if (!link.includes(".html")) return;

    e.preventDefault();
    document.body.classList.remove("loaded");

    setTimeout(() => {
      window.location.href = link;
    }, 400);
  });
});

// NAVIGASI BUTTON
function goAbout(){
  document.body.classList.remove("loaded");
  setTimeout(() => {
    window.location.href = "about.html";
  }, 400);
}

// EDIT PROFIL
function editProfile(){
  const name = prompt("Nama:", document.getElementById("nameDisplay").textContent);
  const age = prompt("Umur:", document.getElementById("ageDisplay").textContent);
  const bio = prompt("Bio:", document.getElementById("bioDisplay").textContent);

  if(name) document.getElementById("nameDisplay").textContent = name;
  if(age) document.getElementById("ageDisplay").textContent = age;
  if(bio) document.getElementById("bioDisplay").textContent = bio;
}
