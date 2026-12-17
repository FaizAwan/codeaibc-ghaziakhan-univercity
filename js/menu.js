/* Menu tabs: render sample dishes per course. Replace the data with your own menu. */
(function () {
  "use strict";

  var menu = {
    antipasti: [
      { name: "Burrata e pomodori", desc: "Farm tomatoes, basil oil, toasted sourdough", price: 14 },
      { name: "Focaccia di Recco", desc: "Thin, blistered, filled with stracchino", price: 11 },
      { name: "Polpette della nonna", desc: "Beef and pork meatballs, sugo, pecorino", price: 13 },
      { name: "Carciofi alla brace", desc: "Charred artichokes, lemon, mint", price: 12 }
    ],
    pasta: [
      { name: "Tagliatelle al ragù", desc: "Hand-cut pasta, slow beef and pork ragù", price: 19 },
      { name: "Cacio e pepe", desc: "Tonnarelli, pecorino romano, black pepper", price: 17 },
      { name: "Pappardelle al cinghiale", desc: "Wide ribbons, wild boar stew", price: 22 },
      { name: "Ravioli di zucca", desc: "Pumpkin, brown butter, amaretti crumble", price: 18 }
    ],
    mains: [
      { name: "Bavette alla brace", desc: "Oak-grilled bavette, salsa verde, rocket", price: 29 },
      { name: "Branzino intero", desc: "Whole sea bass, fennel, charred lemon", price: 27 },
      { name: "Pollo al mattone", desc: "Brick-pressed chicken, rosemary potatoes", price: 24 },
      { name: "Verdure del contadino", desc: "Fire-roasted seasonal vegetables, almond sauce", price: 19 }
    ],
    dolci: [
      { name: "Tiramisù della casa", desc: "Espresso, mascarpone, cocoa", price: 9 },
      { name: "Panna cotta", desc: "Vanilla, macerated figs", price: 8 },
      { name: "Cantucci e vin santo", desc: "Almond biscotti with sweet wine", price: 10 }
    ]
  };

  var list = document.getElementById("menuList");
  if (!list) return;

  function render(course) {
    list.innerHTML = "";
    (menu[course] || []).forEach(function (dish) {
      var li = document.createElement("li");

      var box = document.createElement("div");
      box.className = "dish";
      var h = document.createElement("h3");
      h.textContent = dish.name;
      var p = document.createElement("p");
      p.textContent = dish.desc;
      box.appendChild(h);
      box.appendChild(p);

      var dots = document.createElement("span");
      dots.className = "dots";
      dots.setAttribute("aria-hidden", "true");

      var price = document.createElement("span");
      price.className = "price";
      price.textContent = "$" + dish.price;

      li.appendChild(box);
      li.appendChild(dots);
      li.appendChild(price);
      list.appendChild(li);
    });
  }

  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.setAttribute("aria-selected", "false"); });
      tab.setAttribute("aria-selected", "true");
      render(tab.dataset.course);
    });
  });

  render("antipasti");
})();