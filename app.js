"use strict";

const mobileMenu = document.getElementById('mobileMenu');
const hamburger = document.querySelector('.hamburger-menu');
const mobileLinks = document.querySelectorAll('#mobileMenu ul li a');
const keyboardSection = document.getElementById('keyboardSecContainer');
const mouseSection = document.getElementById('mouseSecContainer');
const mousePadSection = document.getElementById('mousepadsSecContainer');
const headphonesSection = document.getElementById('headphonesSecContainer');

hamburger.addEventListener('click',()=>{


  mobileMenu.classList.toggle('open');

});


mobileLinks.forEach((link)=>{
  link.addEventListener('click',()=>{
    mobileMenu.classList.toggle('open');
  })
})




const allKeyboards = [
  {name: 'Asus Rog Strix Scope II', image:'./assets/keyboard/rog-strix-scope-2.jpg',},
  {name: 'Logitech G512-X', image: './assets/keyboard/g512-x.jpg',},
  {name: 'Logitech G Pro X TKL', image: './assets/keyboard/g-pro-x-tkl.jpg',},
  {name: 'Logitech Pro X 60', image: './assets/keyboard/pro-x-60.webp',},
  {name: 'SteelSeries Apex Pro Gen 3 TKL', image: './assets/keyboard/apex-pro-tkl-3.jpg',},
  {name: 'Razer Black Widow V40', image: './assets/keyboard/razer-black-widow-v40.jpg',},
];



const allMouse = [
  {name: 'Logitech G PRO X2', image:'./assets/mouse/logitech-g-pro-x2.webp',},
  {name: 'Razer Viper V3 PRO', image: './assets/mouse/razer-viper-v3-pro.jpg',},
  {name: 'McHose 17 ULTRA', image: './assets/mouse/mchose-17-ultra.jpg',},
  {name: 'Razer Basilisk V3', image: './assets/mouse/razer-basilisk-v3.jpg',},
  {name: 'Logitech G502 X', image: './assets/mouse/logitech-g-502-x.jpg',},
  {name: 'Logitech G309', image: './assets/mouse/logitech-g-309.jpg',},

];



const allMousePads = [
  {name: 'Ghost Rider', image:'./assets/mousepad/ghost-rider.jpg',},
  {name: 'HyperBeast', image: './assets/mousepad/hyperbeast.jpg',},
  {name: 'Inferno Oni', image: './assets/mousepad/infernooni.webp',},
  {name: 'Obsidian Dragon', image: './assets/mousepad/obsidian-dragon.jpg',},
  {name: 'Project 01', image: './assets/mousepad/project-01.jpg',},
  {name: 'Silent Warrior', image: './assets/mousepad/silent-warrior.jpg',},

];


const allHeadphones = [
  {name: 'Logitech G522', image:'./assets/headphones/logitech-g-522.webp',},
  {name: 'Logitech G733', image: './assets/headphones/logitech-g-733.jpg',},
  {name: 'Logitech G PRO X', image: './assets/headphones/logitech-g-pro-x.jpg',},
  {name: 'Razer Black Shark V2', image: './assets/headphones/razer-black-shark-v2.jpg',},
  {name: 'SteelSeries Artic Nova X3', image: './assets/headphones/steelseries-artic-nova-x3.jpg',},
  {name: 'SteelSeries Artic Nova', image: './assets/headphones/steelseries-artic-nova.jpg',},

];









function renderProducts(productsList, targetSection) {
  
  productsList.forEach((product)=>{
    const singleKontejner = document.createElement('div');
    singleKontejner.classList.add('single-product-container');

    const naslov = document.createElement('h3');
    naslov.textContent = product.name;

    const slika = document.createElement('img');
    slika.src = product.image;

    const dugmeExplore = document.createElement('button');
    dugmeExplore.textContent = 'Explore';

    singleKontejner.append(naslov, slika, dugmeExplore);
    targetSection.appendChild(singleKontejner);

  });


}


renderProducts(allKeyboards, keyboardSection);
renderProducts(allMouse, mouseSection);
renderProducts(allMousePads, mousePadSection);
renderProducts(allHeadphones, headphonesSection);