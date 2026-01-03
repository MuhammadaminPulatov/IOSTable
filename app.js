const elText = document.querySelector(".text");
const elParent = document.querySelector("#tbody");
const button = document.querySelector(".btn");

let currentDate = new Date();

let date = String(currentDate.getDate()).padStart(2, "0");
let month = String(currentDate.getMonth() + 1).padStart(2, "0");
let year = currentDate.getFullYear();

elText.innerHTML = `${date}/${month}/${year}`;

let users = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    phone: "1-770-736-8031 x56442",
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    phone: "010-692-6593 x09125",
  },
  {
    id: 3,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "Nathan@yesenia.net",
    phone: "1-463-123-4447",
  },
  {
    id: 4,
    name: "Patricia Lebsack",
    username: "Karianne",
    email: "Julianne.OConner@kory.org",
    phone: "493-170-9623 x156",
  },
  {
    id: 5,
    name: "Chelsey Dietrich",
    username: "Kamren",
    email: "Lucio_Hettinger@annie.ca",
    phone: "(254)954-1289",
  },
];

function renderUsers(arr, parent) {
  for (let i = 0; i < arr.length; i++) {
    parent.innerHTML += `
      <tr>
        <td>${arr[i].id}</td>
        <td>${arr[i].name}</td>
        <td>${arr[i].username}</td>
        <td>${arr[i].email}</td>
        <td>${arr[i].phone}</td>
      </tr>
    `;
  }
}

button.addEventListener("click", () => {
  renderUsers(users, elParent);
});
