const prompt = require('prompt-sync')({sigint:true})

function urutkanTigaBilangan(a, b, c) {
    const bilangan = [a, b, c];
    
    bilangan.sort((x, y) => x - y);
    
    return bilangan;
  }

  const bilanganTerurut = urutkanTigaBilangan(10.5, 2, 8.1);
  console.log(`Bilangan terurut: [${bilanganTerurut.join(', ')}]`);