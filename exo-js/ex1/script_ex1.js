const firstname = 'Bilel';
const age = 22;
const isStudent = true;
const hobbies = ['pomme', 'poire', 'banane'];
const person = { name: 'Bilel', age: 22, city: 'Colombe' };

console.log(typeof firstname);   // 'string'
console.log(typeof age);  // 'number'
console.log(typeof isStudent); // 'boolean'

console.log(hobbies[0]);     // 'pomme' (on compte à partir de 0)
console.log(hobbies.length); // 3
console.log(person.name);


function createDescription(age, city) {
    return `Bonjour j'ai ${age} et j'habite à ${city}`
}

console.log(createDescription(age, person.city))


const nameElement = document.querySelector('#name'); 
const descriptionElement = document.querySelector('#description')
const hobbieslistElement = document.querySelector('#hobbies')

nameElement.textContent = firstname
descriptionElement.textContent = createDescription(age, person.city)
hobbieslistElement.textContent = hobbies

for (const i of hobbies) {
  const li = document.createElement('li');
  li.textContent = i;
  hobbieslistElement.append(li);
}

console.log(hobbieslistElement);


const buttonElement = document.querySelector('#button');

buttonElement.addEventListener('click', () => 
    {document.body.classList.toggle('dark');
});