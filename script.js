// --- Header Elements ---
const menuBtn = document.querySelector('#menu-btn');
const menuDropdown = document.querySelector('#menu-dropdown');
const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const cartBtn = document.querySelector('#cart-btn');
const cartDropdown = document.querySelector('#cart-dropdown');
const userBtn = document.querySelector('#user-btn');
const userDropdown = document.querySelector('#user-dropdown');

// --- Menu Toggle ---
menuBtn.addEventListener('click', () => {
    menuDropdown.classList.toggle('active');
    // boshqa dropdownlar yopilsin
    cartDropdown.classList.remove('active');
    userDropdown.classList.remove('active');
});

// --- Search Submit ---
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if(query) {
        alert(`Siz qidiryapsiz: ${query}`);
        searchInput.value = '';
    }
});

// --- Cart Toggle ---
cartBtn.addEventListener('click', () => {
    cartDropdown.classList.toggle('active');
    menuDropdown.classList.remove('active');
    userDropdown.classList.remove('active');
});

// --- User Account Toggle ---
userBtn.addEventListener('click', () => {
    userDropdown.classList.toggle('active');
    menuDropdown.classList.remove('active');
    cartDropdown.classList.remove('active');
});

// --- Click Outside to Close Dropdowns ---
document.addEventListener('click', (e) => {
    if(!e.target.closest('.dropdown-btn') && !e.target.closest('.dropdown')) {
        menuDropdown.classList.remove('active');
        cartDropdown.classList.remove('active');
        userDropdown.classList.remove('active');
    }
});
