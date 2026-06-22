const prompt = require("prompt-sync")({sigint : true})

let a = parseInt(prompt("Masukkan angka pertama: "));
let b = parseInt(prompt("Masukkan angka kedua: "));
let c = parseInt(prompt("Masukkan angka ketiga: "));

let arr = [a, b, c];
arr.sort((x, y) => x - y);

console.log("Hasil urutan:", arr.join(", "));