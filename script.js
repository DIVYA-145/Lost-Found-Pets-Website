/* ============================================
   PetFinder — Lost & Found Pets JS
   Handles localStorage, dynamic display, etc.
============================================ */

/**
 * Utility — load pet data from localStorage
 */
function getPets(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

/**
 * Utility — save pet data to localStorage
 */
function savePets(key, pets) {
  localStorage.setItem(key, JSON.stringify(pets));
}

/**
 * Display pets on homepage (Lost / Found sections)
 */
function displayPets() {
  const lostPets = getPets('lostPets');
  const foundPets = getPets('foundPets');

  const lostContainer = document.getElementById('recentLost');
  const foundContainer = document.getElementById('recentFound');

  // Clear placeholders
  if (lostContainer) lostContainer.innerHTML = "";
  if (foundContainer) foundContainer.innerHTML = "";

  // Show Lost Pets
  if (lostPets.length === 0) {
    lostContainer.innerHTML = `<div class="card placeholder">No lost pets reported yet.</div>`;
  } else {
    lostPets.slice(-3).reverse().forEach(pet => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${pet.image || 'placeholder.jpg'}" alt="${pet.name}">
        <h3>${pet.name}</h3>
        <p><strong>Breed:</strong> ${pet.breed}</p>
        <p><strong>Location:</strong> ${pet.location}</p>
        <p>${pet.description}</p>
      `;
      lostContainer.appendChild(card);
    });
  }

  // Show Found Pets
  if (foundPets.length === 0) {
    foundContainer.innerHTML = `<div class="card placeholder">No found pets reported yet.</div>`;
  } else {
    foundPets.slice(-3).reverse().forEach(pet => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${pet.image || 'placeholder.jpg'}" alt="${pet.type}">
        <h3>${pet.type}</h3>
        <p><strong>Breed:</strong> ${pet.breed}</p>
        <p><strong>Location:</strong> ${pet.location}</p>
        <p>${pet.description}</p>
      `;
      foundContainer.appendChild(card);
    });
  }
}

/**
 * Handle Add Pet Form (both Lost & Found)
 */
function handleAddPetForm(formId, storageKey) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Get values
    const formData = new FormData(form);
    const pet = Object.fromEntries(formData.entries());

    // Validation
    if (!pet.name && storageKey === 'lostPets') {
      alert("Please enter the pet name.");
      return;
    }
    if (!pet.location) {
      alert("Please enter the location.");
      return;
    }

    // Handle uploaded image
    const file = form.querySelector('input[type=file]').files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function () {
        pet.image = reader.result;
        savePetData(storageKey, pet);
      };
      reader.readAsDataURL(file);
    } else {
      pet.image = '';
      savePetData(storageKey, pet);
    }
  });
}

/**
 * Save pet and redirect
 */
function savePetData(key, pet) {
  const pets = getPets(key);
  pets.push(pet);
  savePets(key, pets);
  alert("Pet added successfully!");
  window.location.href = "index.html";
}

/**
 * Initialize (only runs where needed)
 */
document.addEventListener("DOMContentLoaded", () => {
  // Display pets on home page
  if (document.getElementById('recentLost') || document.getElementById('recentFound')) {
    displayPets();
  }

  // Handle add pet forms (Lost and Found)
  handleAddPetForm("addLostForm", "lostPets");
  handleAddPetForm("addFoundForm", "foundPets");
});
// ===== HERO SLIDER FUNCTIONALITY =====
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Auto-slide every 6 seconds
if (slides.length > 0) {
  showSlide(currentSlide);
  setInterval(nextSlide, 6000);
}
// ===== ADD PET FORM LOGIC =====
const addPetForm = document.getElementById("addPetForm");
if (addPetForm) {
  const urlParams = new URLSearchParams(window.location.search);
  const mode = urlParams.get("mode") || "lost"; // default: lost

  // Update labels dynamically
  document.getElementById("formTitle").textContent =
    mode === "found" ? "Report a Found Pet" : "Report a Lost Pet";
  document.getElementById("dateLabel").textContent =
    mode === "found" ? "Found" : "Lost";
  document.getElementById("locationLabel").textContent =
    mode === "found" ? "Found" : "Lost";

  const petType = document.getElementById("petType");
  const breedContainer = document.getElementById("breedContainer");
  const colorSelect = document.getElementById("colorSelect");
  const customColorContainer = document.getElementById("customColorContainer");
  const sizeSelect = document.getElementById("sizeSelect");
  const customSizeContainer = document.getElementById("customSizeContainer");

  // Conditional breed dropdowns
  petType.addEventListener("change", () => {
    let html = "";
    if (petType.value === "Dog") {
      html = `
        <label>Breed *</label>
        <select name="breed" required>
          <option value="">Select</option>
          <option value="Labrador">Labrador</option>
          <option value="Beagle">Beagle</option>
          <option value="German Shepherd">German Shepherd</option>
        </select>`;
    } else if (petType.value === "Cat") {
      html = `
        <label>Breed *</label>
        <select name="breed" required>
          <option value="">Select</option>
          <option value="Persian">Persian</option>
          <option value="Siamese">Siamese</option>
          <option value="Maine Coon">Maine Coon</option>
        </select>`;
    } else {
      html = `<label>Breed</label><input type="text" name="breed" placeholder="Enter breed">`;
    }
    breedContainer.innerHTML = html;
  });

  // Custom color textbox
  colorSelect.addEventListener("change", () => {
    if (colorSelect.value === "Other") {
      customColorContainer.innerHTML = `<input type="text" name="customColor" placeholder="Enter custom color" required>`;
    } else {
      customColorContainer.innerHTML = "";
    }
  });

  // Custom size textbox
  sizeSelect.addEventListener("change", () => {
    if (sizeSelect.value === "Other") {
      customSizeContainer.innerHTML = `<input type="text" name="customSize" placeholder="Enter custom size" required>`;
    } else {
      customSizeContainer.innerHTML = "";
    }
  });

  // Validation + Save to localStorage
  addPetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(addPetForm);
    const pet = Object.fromEntries(formData.entries());

    // Contact number validation
    if (!/^\d{10}$/.test(pet.contact)) {
      alert("Please enter a valid 10-digit contact number.");
      return;
    }

    // Handle image upload
    const file = addPetForm.querySelector("input[type=file]").files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function () {
        pet.image = reader.result;
        savePetData(mode === "found" ? "foundPets" : "lostPets", pet);
      };
      reader.readAsDataURL(file);
    } else {
      pet.image = "";
      savePetData(mode === "found" ? "foundPets" : "lostPets", pet);
    }
  });
}


// Load lost pets from localStorage and show on Lost Pets page
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("lostPetsContainer");
  if (!container) return;

  const lostPets = JSON.parse(localStorage.getItem("lostPets")) || [];

  if (lostPets.length === 0) return;

  container.innerHTML = lostPets.map(pet => `
    <div class="card">
      <img src="${pet.image || 'default-pet.jpg'}" alt="${pet.name}">
      <div class="card-content">
        <h3>${pet.name}</h3>
        <p><strong>Breed:</strong> ${pet.breed}</p>
        <p><strong>Color:</strong> ${pet.color}</p>
        <p><strong>Location:</strong> ${pet.location}</p>
        <p>${pet.description.length > 80 ? pet.description.substring(0, 80) + '...' : pet.description}</p>
        <small>📅 Lost on ${pet.dateLost}</small>
      </div>
    </div>
  `).join('');
});
// Load found pets from localStorage
document.addEventListener("DOMContentLoaded", () => {
  const foundContainer = document.getElementById("foundPetsContainer");
  if (!foundContainer) return;

  const foundPets = JSON.parse(localStorage.getItem("foundPets")) || [];

  if (foundPets.length === 0) return;

  foundContainer.innerHTML = foundPets.map(pet => `
    <div class="card">
      <img src="${pet.image || 'default-pet.jpg'}" alt="${pet.petType}">
      <div class="card-content">
        <h3>${pet.petType}</h3>
        <p><strong>Breed:</strong> ${pet.breed}</p>
        <p><strong>Color:</strong> ${pet.color}</p>
        <p><strong>Found At:</strong> ${pet.location}</p>
        <p>${pet.description.length > 80 ? pet.description.substring(0, 80) + '...' : pet.description}</p>
        <small>📅 Found on ${pet.dateFound}</small>
      </div>
    </div>
  `).join('');
});
// Handle conditional dropdowns & saving data
document.addEventListener("DOMContentLoaded", () => {
  const petType = document.getElementById("petType");
  const breedGroup = document.getElementById("breedGroup");
  const breedSelect = document.getElementById("breed");
  const color = document.getElementById("color");
  const customColor = document.getElementById("customColor");
  const size = document.getElementById("size");
  const customSize = document.getElementById("customSize");
  const form = document.getElementById("addPetForm");

  if (!form) return;

  // Dynamic breed options
  const breeds = {
    Dog: ["Labrador", "Beagle", "German Shepherd", "Bulldog"],
    Cat: ["Persian", "Siamese", "Bengal", "Maine Coon"]
  };

  petType.addEventListener("change", () => {
    const type = petType.value;
    if (breeds[type]) {
      breedGroup.style.display = "block";
      breedSelect.innerHTML = breeds[type].map(b => `<option value="${b}">${b}</option>`).join("");
    } else {
      breedGroup.style.display = "none";
    }
  });

  // Custom color field
  color.addEventListener("change", () => {
    customColor.style.display = color.value === "Other" ? "block" : "none";
  });

  // Custom size field
  size.addEventListener("change", () => {
    customSize.style.display = size.value === "Other" ? "block" : "none";
  });

  // Form submission
  form.addEventListener("submit", e => {
    e.preventDefault();

    const mode = document.getElementById("mode").value;
    const name = document.getElementById("petName").value.trim();
    const type = petType.value;
    const breed = breedSelect.value || "Unknown";
    const colorValue = color.value === "Other" ? customColor.value : color.value;
    const sizeValue = size.value === "Other" ? customSize.value : size.value;
    const gender = document.getElementById("gender").value;
    const date = document.getElementById("date").value;
    const location = document.getElementById("location").value.trim();
    const id = document.getElementById("identifier").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const description = document.getElementById("description").value.trim();
    const imageInput = document.getElementById("image");

    if (!mode || !type || !colorValue || !sizeValue || !date || !location || !description || !contact) {
      alert("Please fill in all required fields!");
      return;
    }

    if (!/^[0-9]{10}$/.test(contact)) {
      alert("Please enter a valid 10-digit contact number.");
      return;
    }

    let imageURL = "";
    if (imageInput.files.length > 0) {
      const file = imageInput.files[0];
      imageURL = URL.createObjectURL(file);
    }

    const petData = {
      name,
      petType: type,
      breed,
      color: colorValue,
      size: sizeValue,
      gender,
      dateLost: date,
      location,
      identifier: id,
      contact,
      description,
      image: imageURL
    };

    const key = mode === "lost" ? "lostPets" : "foundPets";
    const pets = JSON.parse(localStorage.getItem(key)) || [];
    pets.push(petData);
    localStorage.setItem(key, JSON.stringify(pets));

    alert(`Your ${mode} pet report has been submitted!`);
    window.location.href = mode === "lost" ? "lost-pets.html" : "found-pets.html";
  });
});
