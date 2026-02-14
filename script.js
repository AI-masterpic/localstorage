// #1 String
const str = "Aidan";
localStorage.setItem("user", str);
const localStr = localStorage.getItem("user");
console.log(localStr);

// #2 Number
const num = 25;
localStorage.setItem("age", num);
const localNum = +localStorage.getItem("age");
console.log(localNum);

// #3 Boolean

const bool = false;
localStorage.setItem("isactive", bool);
const localBool = localStorage.getItem("isActive") === "true";
console.log(localBool);

// #4 massive

const arr = [20, 21, 22, 25, 26, 27, 28, 29, "future", "hand"];

localStorage.setItem("arr", JSON.stringify(arr));
const localArr = JSON.parse(localStorage.getItem("arr"));
console.log(localArr);

// #5 object

const obj = {
  name: "Aidan",
  gender: "male",
  email: "salikov@gmail.com",
  job: "Sheriff",
  address: {
    city: "Boston",
    country: "USA",
  },
};

localStorage.setItem("obj", JSON.stringify(obj));
const localObj = JSON.parse(localStorage.getItem("obj"));
console.log(localObj);
