

const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];


let stringFor = '';
for (let i = 0; i < friends.length; i++) {
  stringFor += friends[i];
  if (i < friends.length - 1) {
    stringFor += ',';
  }
}
console.log('Через for:', stringFor);


const stringJoin = friends.join(',');
console.log('Через join:', stringJoin);



let cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
];

console.log('Початкові картки:', cards);



const cardToRemove = 'Карточка-3';
let index = cards.indexOf(cardToRemove);
if (index !== -1) {
  cards.splice(index, 1);
}
console.log('Після видалення:', cards);



const cardToInsert = 'Карточка-6';
cards.splice(2, 0, cardToInsert); 
console.log('Після додавання:', cards);



const cardToUpdate = 'Карточка-4';
index = cards.indexOf(cardToUpdate);
if (index !== -1) {
  cards[index] = 'Оновлена карточка-4';
}
console.log('Після оновлення:', cards);
