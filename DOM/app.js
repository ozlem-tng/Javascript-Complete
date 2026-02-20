// const h1 = document.getElementById('main-title');

// h1.textContent = 'Some New Tittle!';
// h1.style.color = 'white';
// h1.style.backgroundColor = 'black';

// const li = document.querySelector('li:last-of-type');
// li.textContent = li.textContent + ' (Changed!)';

// const body = document.body;

// const listItemElement = document.getElementsByTagName('li');

// for (const listItem of listItemElement) {
//   console.dir(listItem);
// }

const ul = document.body.firstElementChild.nextElementSibling;
const firstLi = ul.firstElementChild;

console.log(firstLi);

const section = document.querySelector('section');
const button= document.querySelector('button');
// section.style.backgroundColor='red-bg';

section.className = 'red-bg';

button.addEventListener('click', () => {
  // if (section.className === 'red-bg visible') {
  //   section.className = 'red-bg invisible';
  // } else {
  //   section.className = 'red-bg visible';
  // }

  section.classList.toggle('visible');
  section.classList.toggle('invisible');
});
