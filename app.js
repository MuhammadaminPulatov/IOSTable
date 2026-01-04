const elText = document.querySelector(".text");
const elParent = document.querySelector("#tbody");
const btn = document.querySelector(".btn");
const modeBtn = document.querySelector(".mode-btn");
const html = document.documentElement;

elText.textContent = new Date()
  .toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
  .replace(/ /g, " · ");

const users = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "sincere@april.biz",
    phone: "1-770-736-8031",
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "shanna@melissa.tv",
    phone: "010-692-6593",
  },
  {
    id: 3,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "nathan@yesenia.net",
    phone: "1-463-123-4447",
  },
  {
    id: 4,
    name: "Patricia Lebsack",
    username: "Karianne",
    email: "julianne@kory.org",
    phone: "493-170-9623",
  },
];

function render(list) {
  elParent.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    const u = list[i];
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${u.id}</td>
      <td><strong>${u.name}</strong></td>
      <td><a class="data-link" href="https://t.me/${u.username.toLowerCase()}">@${u.username.toLowerCase()}</a></td>
      <td><a class="data-link" href="mailto:${u.email}">${u.email}</a></td>
      <td><a class="data-link" href="tel:${u.phone}">${u.phone}</a></td>
    `;

    elParent.append(tr);

    tr.style.opacity = "0";
    tr.style.transform = "translateY(10px)";

    setTimeout(
      (function (tr) {
        return function () {
          tr.style.transition = "0.6s cubic-bezier(0.23, 1, 0.32, 1)";
          tr.style.opacity = "1";
          tr.style.transform = "translateY(0)";
        };
      })(tr),
      i * 100
    );
  }
}

btn.addEventListener("click", () => render(users));

modeBtn.addEventListener("click", () => {
  const dark = html.dataset.theme === "dark";
  html.dataset.theme = dark ? "light" : "dark";
  modeBtn.textContent = dark ? "☀️" : "🌙";
});
