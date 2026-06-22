const prompt = require("prompt-sync")({sigint : true})

let karakter = prompt("Masukkan satu digit (0-9): ");

let angka = parseInt(karakter);

if (!isNaN(angka) && angka >= 0 && angka <= 9) {
  console.log("Nilai integer:", angka);
} else {
  console.log("Input bukan digit 0-9");
}const prompt = require("prompt-sync")({sigint : true})

let karakter = prompt("Masukkan satu digit (0-9): ");

let angka = parseInt(karakter);

if (!isNaN(angka) && angka >= 0 && angka <= 9) {
  console.log("Nilai integer:", angka);
} else {
  console.log("Input bukan digit 0-9");
}