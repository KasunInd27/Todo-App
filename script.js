//console.log("Hey Students");

// Primitive Data Types
/*
1. String
2. Number
3. Boolean

console.log("5");
console.log(5);
console.log(true);
console.log(false);
*/

//Variables
/*
let name = "Kasun";
name = "Indrajith";
console.log(name);

const name1 = "Kasun";
console.log(name1);
*/

//Operators
/*
console.log(10+5);
console.log(10-5);
console.log(10*5);
console.log(10/5);
console.log(8%5);

console.log("Full-stack" + " Engineering");  //Concatenate operator

//Comparison Operators
console.log(10 > 5); //Conditional state
console.log(10 < 5);
console.log(10 == 5);
console.log(10 != 5);
console.log(10 == 10);
console.log(10 === 10);  //Check whether the data type also equal
console.log(10 === '10'); 

//Logical Operators
console.log((10 > 5) && (4 > 2));  //AND
console.log((10 > 5) && (4 > 8));
console.log((10 === 5) && (4 > 2));
console.log((10 > 5) || (4 > 8));  //OR
console.log((10 > 15) || (4 > 8));
console.log(!(4 > 2));  //NOT
console.log(!(4 > 8));
*/
/*
//Conditional Branching
//if-else
let age = 18;

if (age >= 18) {
    console.log("You are an adult");
}
else {
    console.log("You are an minor");
}

//if - else if - else
let marks = 70;
if (marks >= 75) {
    console.log("You got an A");
}  else if (marks >= 65) {
    console.log("You got a B");
}  else if (marks >= 55) {
    console.log("You got a C");
}  else {
    console.log("You got a D");
}
*/

//Switch case
/*
const day = 3;
let dayName;

switch (day) {
  case 1:
    dayName = 'Sunday';
    break;
  case 2:
    dayName = 'Monday';
    break;
  case 3:
    dayName = 'Tuesday';
    break;
  case 4:
    dayName = 'Wednesday';
    break;
  case 5:
    dayName = 'Thursday';
    break;
  case 6:
    dayName = 'Friday';
    break;
  case 7:
    dayName = 'Saturday';
    break;
  default:
    dayName = 'Invalid day';
}

console.log(dayName);
*/

/*
//Iterations
//For loop
for (let i = 0; i < 10; i++) {
    console.log(i);
    console.log("Kasun");
}

//While loop
let num = parseInt (prompt("Enter a number: "));
console.log(num);

while (num > 0) {
    num = parseInt(prompt("Enter a number: "));
    console.log(num);
}
*/

/*
//Functions
//Function declaration
function add(a, b){
    console.log(a + b);
}
add(10, 20);

//Function definition
const add = (a, b) =>{
    console.log(a + b);
}
add(10, 20);
*/

/*
//Data Structures
//-Arrays-
const nums = [2, 3, 5, 7, 11];
console.log(nums[4]);
console.log(nums);
nums[3] = 13;
console.log(nums);

const fruits = ["Apple", "Mango", "Banana"];
console.log(fruits);

const mix = ["Apple", 1, true, "Mango", "Banana"];
console.log(mix);

//Array methods
const nums = [2, 3, 5, 7, 11];
console.log(nums);

console.log(nums.length);  //Array length

nums.push(13);   //The push() method adds a new element to an array (at the end):
console.log(nums);

nums.pop();   //The pop() method removes the last element from an array:
console.log(nums);

const fruits = ["Apple", "Mango", "Banana"];
console.log(fruits);

console.log(fruits.join(" "));  //The join() method also joins all array elements into a string.

const eveNum = [2, 4, 6, 8, 10];
console.log(eveNum);

eveNum.shift(); //The shift() method removes the first array element and "shifts" all other elements to a lower index.
console.log(eveNum);

eveNum.unshift(0);   //The unshift() method adds a new element to an array (at the beginning), and "unshifts" older elements:
console.log(eveNum);  
*/

/*
//Array Iterations
//for loop
const nums = [2, 3, 5, 7, 11];
for(let i = 0; i < nums.length; i++) {
    const element = nums[i];
    console.log(element);
}

//for-of loop
const nums = [2, 3, 5, 7, 11];
for(const element of nums){
    console.log(element);
}
*/

/*
//Array Iteration Methods
//Array forEach()
const nums = [2, 3, 5, 7, 11];
nums.forEach((element) => {   //The forEach() method calls a function (a callback function) once for each array element.
    console.log(element);
});

//Array map()
const nums = [2, 3, 5, 7, 11];
console.log(nums);
const doubledNums = nums.map((element) => {  //The map() method creates a new array by performing a function on each array element.
    console.log(element);
    return element * 2;
});
console.log(doubledNums);
*/

/*
//-Object-
const kasun = {
    name: "Kasun",
    age: 25,
    gender: "Male",
    occupation: "Software Engineer",
    hobbies: ["Reading", "Writing", "Coding"],
    address: {
        city: "Colombo",
        country: "Sri Lanka",
    },
    isMarried: false,

    greet: () => {
        console.log("Hello, I am " + kasun.name);
    }
};

console.log(kasun);
console.log(kasun.name);
console.log(kasun.occupation);

kasun.occupation = "Udergraduate";
console.log(kasun);

kasun.greet();
*/

/*
//DOM Manipulation (Document Object Model)

console.dir(document);
console.dir(document.children);
console.dir(document.children[0].children[1].children);

const todoCreateButton = document.querySelector(".todo__create__button");
console.log(todoCreateButton);
console.dir(todoCreateButton);

todoCreateButton.textContent = "Add Todo";
todoCreateButton.style.backgroundColor = "#00ff00";

const container = document.querySelector(".container");
console.dir(container.innerHTML);
container.innerHTML = "<h1>Hello</h1>"
*/

/*Events => Things that happen on our web page, or specific elements
    -Because of user
    -Automatic events
*/

/*
const todoCreateButton = document.querySelector(".todo__create__button");
const allH1 = document.querySelector("h1");
console.log(allH1);

todoCreateButton.addEventListener("click", () => {
    console.log("You Click The Button");
});
*/

const todoCreateButton = document.querySelector(".todo__create__button");
const todoContainer = document.querySelector(".todo__container");
const todoInput = document.querySelector("#todo__input");

const todoItems = [];

// Add todo functionality
todoCreateButton.addEventListener("click", addTodo);

// Allow Enter key to add todo
todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

/*todoCreateButton.addEventListener("click", () => {
    const todoText = todoInput.value.trim();
    if (todoText === "") {
        alert("Please enter a valid todo");
        return;
    }

    todoItems.push(todoText);
    // console.log(todoItems);
    todoInput.value = "";


    const todoElements = todoItems.map((todoItem, index) => {
        return `<div class="todo__item">
          <div class="todo__item__left">
            <input type="checkbox" id="completed" name="completed" />
            <span>${todoItem}</span>
          </div>
          <div class="todo__item__right">
            <svg
              class="todo__delete__button"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="red"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-trash"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
          </div>
        </div>`;
    });

    todoContainer.innerHTML = todoElements.join(" ");
    //console.log(todoElements);
});*/

function addTodo() {
    const todoText = todoInput.value.trim();
        if (todoText === "") {
          alert("Please enter a valid todo");
          return;
        }

        // Add new todo item with completed status
        todoItems.push({
          text: todoText,
          completed: false,
          id: Date.now() // Simple ID generation
        });

        todoInput.value = "";
        renderTodos();
    }

function renderTodos() {
    const todoElements = todoItems.map((todoItem, index) => {
    const completedClass = todoItem.completed ? 'todo__item--completed' : '';
    const checkedAttr = todoItem.completed ? 'checked' : '';
          
    return `<div class="todo__item ${completedClass}" data-index="${index}">
        <div class="todo__item__left">
            <input type="checkbox" ${checkedAttr} data-index="${index}" class="todo-checkbox" />
            <span>${todoItem.text}</span>
        </div>
        <div class="todo__item__right">
          <svg
            class="todo__delete__button"
            data-index="${index}"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="red"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
        </div>
      </div>`;
    });

    todoContainer.innerHTML = todoElements.join("");
        
    // Add event listeners for checkboxes and delete buttons
    addEventListeners();
}

function addEventListeners() {
    // Checkbox event listeners
    const checkboxes = document.querySelectorAll('.todo-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleCheckboxChange);
    });

    // Delete button event listeners
    const deleteButtons = document.querySelectorAll('.todo__delete__button');
    deleteButtons.forEach(button => {
        button.addEventListener('click', handleDelete);
    });
}

function handleCheckboxChange(e) {
    const index = parseInt(e.target.dataset.index);
    const todoItem = todoItems[index];
    const todoItemElement = document.querySelector(`[data-index="${index}"]`);
        
    // Toggle completed status
    todoItem.completed = e.target.checked;
        
    // Add or remove completed class
    if (todoItem.completed) {
        todoItemElement.classList.add('todo__item--completed');
    } else {
        todoItemElement.classList.remove('todo__item--completed');
    }
}

function handleDelete(e) {
    const index = parseInt(e.target.dataset.index);
    todoItems.splice(index, 1);
    renderTodos();
}


// DateTime functionality
const greetingElement = document.querySelector(".container__header h1");
const dateElement = document.querySelector(".container__header p");
const timeElement = document.querySelector(".container__header__time h1");

function updateDateTime() {
  const now = new Date();

  // Greeting based on hour
  const hour = now.getHours();
  let greeting = "Hello";
  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  // Update greeting with name + emoji
  greetingElement.textContent = `${greeting}, Kasun 👋`;

  // Format date
  const options = { weekday: "short", day: "numeric", month: "long", year: "numeric" };
  const formattedDate = now.toLocaleDateString("en-US", options);

  // Format time
  const formattedTime = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: true,
  });

  dateElement.textContent = `Today, ${formattedDate}`;
  timeElement.textContent = formattedTime;
}

// Initial call
updateDateTime();
// Update every second
setInterval(updateDateTime, 1000);





