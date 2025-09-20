let cards = document.querySelectorAll(".cards");
let all = document.querySelectorAll(`.title ul li`);

//Theame Function

let theme = document.querySelector(".themeBtn");
let icon = document.querySelector(".icon");
let themeDark = true;
theme.onclick = function () {
  if (themeDark === true) {
    //Dark Theme
    themeDark = false;
    document.querySelectorAll("*").forEach((el) => {
      el.classList.add("light");
      icon.src = "/assets/images/icon-moon.svg";
      icon.style.top = "1px";
    });
  } else {
    //Dark Mode theme
    themeDark = true;
    document.querySelectorAll("*").forEach((el) => {
      el.classList.remove("light");
    });
    icon.src = "/assets/images/icon-sun.svg";
    icon.style.top = "2px";
  }
};

cards.forEach((ele) => {
  ele.classList.add("show");
});

//Add Active For Btns Titles
function titleBtns() {
  //Add And Remove Class Active For Lis Btns
  all.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      all.forEach((ele) => ele.classList.remove("active"));
      ele.classList.add("active");
      actionLisBtn();
    });
  });
}
//Action Lis Btns
titleBtns();
function actionLisBtn() {
  // Btns action
  if (all[0].classList.contains("active")) {
    cards.forEach((card) => {
      card.classList.add("show");
    });
  }
  if (all[1].classList.contains("active")) {
    cards.forEach((card) => {
      if (card.lastElementChild.lastElementChild.classList.contains("active")) {
        card.classList.add("show");
      } else {
        card.classList.remove("show");
      }
    });
  }
  if (all[2].classList.contains("active")) {
    cards.forEach((card) => {
      if (card.lastElementChild.lastElementChild.classList.contains("active")) {
        card.classList.remove("show");
      } else {
        card.classList.add("show");
      }
    });
  }
}

//Toggle Active Btn In Cards
function toggleBtn() {
  cards.forEach((card) => {
    let btnCard = card.lastElementChild.lastElementChild;
    btnCard.addEventListener("click", (btn) => {
      if (btn.currentTarget.classList.contains("active")) {
        btn.currentTarget.textContent = "Inactive";
        btn.currentTarget.classList.replace("active", "in-active");
        actionLisBtn();
      } else {
        btn.currentTarget.textContent = "Active";
        btn.currentTarget.classList.replace("in-active", "active");
        actionLisBtn();
      }
    });
  });
}
toggleBtn();

//Remove Btn
function removeFunciton() {
  cards.forEach((card) => {
    let removeBtn = card.lastElementChild.firstElementChild;
    removeBtn.addEventListener("click", (btn) => {
      btn.currentTarget.parentElement.parentElement.remove();
    });
  });
}
removeFunciton();
