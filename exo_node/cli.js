import { readFile } from 'node:fs/promises';


console.log('Bonjour depuis Node.js')
console.log(process.argv);
console.log(process.argv.slice(2))





const contenu = await readFile('data.txt', 'utf-8');
console.log(contenu);


//4

try {
  const text = await readFile('data.txt', 'utf8');
  console.log(text);
} catch (error) {
  if (error.code === 'ENOENT') {        
    console.error(`Fichier introuvable : ${'data.txt'}`);
  } else {
    console.error(error.message);
  }
  process.exitCode = 1;
}

console.log(process.argv);


function parseArgs(list) {
  const [first = 'inconnu'] = list;
  if (first === first.toUpperCase()){
    console.log(`Bonjour ${first}, True`);
  }
  else {
    console.log(`Bonjour ${first}, False`)
  }
}

parseArgs(process.argv.slice(2));



