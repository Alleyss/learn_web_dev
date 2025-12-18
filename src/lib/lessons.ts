export const LESSONS = [
    // ==========================================
    // MODULE 1: HTML MASTERY (10 Lessons)
    // ==========================================
    {
        id: "html_01",
        slug: "html-01",
        title: "HTML Boilerplate",
        type: "html",
        description: "Every website starts here. Type the standard HTML5 structure.",
        order: 1,
        content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Page</title>
</head>
<body>
    <h1>Hello World</h1>
</body>
</html>`
    },
    {
        id: "html_02",
        slug: "html-02",
        title: "Paragraphs & Formatting",
        type: "html",
        description: "Learn to format text with <p>, <b>, <i>, and <u>.",
        order: 2,
        content: `<p>This is a normal paragraph.</p>
<p><b>Bold text</b> and <i>Italic text</i>.</p>
<p><u>Underlined</u> and <mark>highlighted</mark>.</p>`
    },
    {
        id: "html_03",
        slug: "html-03",
        title: "Headings Hierarchy",
        type: "html",
        description: "Use h1 for main titles, h2-h6 for subsections.",
        order: 3,
        content: `<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Subsection</h3>
<h4>Minor Heading</h4>`
    },
    {
        id: "html_04",
        slug: "html-04",
        title: "Hyperlinks",
        type: "html",
        description: "Connect the web using anchor tags <a>.",
        order: 4,
        content: `<a href="https://google.com" target="_blank">Search</a>
<a href="about.html">About Us</a>
<a href="mailto:me@example.com">Email Me</a>`
    },
    {
        id: "html_05",
        slug: "html-05",
        title: "Images & Media",
        type: "html",
        description: "Embed images with the <img> tag. It has no closing tag.",
        order: 5,
        content: `<img src="logo.png" alt="Company Logo" width="200">
<img src="https://via.placeholder.com/150" alt="Placeholder">`
    },
    {
        id: "html_06",
        slug: "html-06",
        title: "Unordered Lists",
        type: "html",
        description: "Create bullet points with <ul> and <li>.",
        order: 6,
        content: `<ul>
    <li>Coffee</li>
    <li>Tea</li>
    <li>Milk</li>
</ul>`
    },
    {
        id: "html_07",
        slug: "html-07",
        title: "Ordered Lists",
        type: "html",
        description: "Create numbered lists with <ol>.",
        order: 7,
        content: `<ol>
    <li>Wake up</li>
    <li>Code</li>
    <li>Sleep</li>
</ol>`
    },
    {
        id: "html_08",
        slug: "html-08",
        title: "Tables",
        type: "html",
        description: "Organize data in rows (tr) and columns (td).",
        order: 8,
        content: `<table border="1">
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>25</td>
  </tr>
</table>`
    },
    {
        id: "html_09",
        slug: "html-09",
        title: "Forms & Inputs",
        type: "html",
        description: "Collect user input with <form> and <input>.",
        order: 9,
        content: `<form>
  <label>Name:</label>
  <input type="text" placeholder="Your Name">
  <br>
  <input type="submit" value="Send">
</form>`
    },
    {
        id: "html_10",
        slug: "html-10",
        title: "Divs & Spans",
        type: "html",
        description: "<div> is a block container, <span> is for inline text.",
        order: 10,
        content: `<div>
  <h3>Card Title</h3>
  <p>Some content inside a div.</p>
  <span>Read more...</span>
</div>`
    },

    // ==========================================
    // MODULE 2: CSS STYLING (10 Lessons)
    // ==========================================
    {
        id: "css_01",
        slug: "css-01",
        title: "Colors & Backgrounds",
        type: "css",
        description: "Add color to your world.",
        order: 11,
        content: `body {
  background-color: #222;
  color: white;
}
h1 {
  color: #ff0055;
}`
    },
    {
        id: "css_02",
        slug: "css-02",
        title: "Fonts & Text",
        type: "css",
        description: "Style typography with font-family and size.",
        order: 12,
        content: `p {
  font-family: 'Arial', sans-serif;
  font-size: 18px;
  line-height: 1.6;
  text-align: center;
}`
    },
    {
        id: "css_03",
        slug: "css-03",
        title: "Borders & Radius",
        type: "css",
        description: "Define edges and rounded corners.",
        order: 13,
        content: `.card {
  border: 2px solid #ccc;
  border-radius: 10px;
  padding: 20px;
}`
    },
    {
        id: "css_04",
        slug: "css-04",
        title: "Margins & Padding",
        type: "css",
        description: "Space: outer (margin) and inner (padding).",
        order: 14,
        content: `div {
  margin: 20px auto;
  padding: 15px;
  background: white;
  color: black;
}`
    },
    {
        id: "css_05",
        slug: "css-05",
        title: "Width & Height",
        type: "css",
        description: "Control the size of elements.",
        order: 15,
        content: `.box {
  width: 50%;
  height: 200px;
  background-color: dodgerblue;
  max-width: 500px;
}`
    },
    {
        id: "css_06",
        slug: "css-06",
        title: "Display & Visibility",
        type: "css",
        description: "Control how elements are displayed.",
        order: 16,
        content: `.hidden {
  display: none;
}
.inline-block {
  display: inline-block;
  width: 100px;
}`
    },
    {
        id: "css_07",
        slug: "css-07",
        title: "Positioning",
        type: "css",
        description: "Relative, Absolute, and Fixed positioning.",
        order: 17,
        content: `.parent {
  position: relative;
}
.child {
  position: absolute;
  top: 10px;
  right: 10px;
}`
    },
    {
        id: "css_08",
        slug: "css-08",
        title: "Flexbox Basics",
        type: "css",
        description: "Layout magic with Flexbox.",
        order: 18,
        content: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}`
    },
    {
        id: "css_09",
        slug: "css-09",
        title: "Pseudo-classes",
        type: "css",
        description: "Style states like hover.",
        order: 19,
        content: `button {
  background: blue;
  transition: 0.3s;
}
button:hover {
  background: darkblue;
  cursor: pointer;
}`
    },
    {
        id: "css_10",
        slug: "css-10",
        title: "Media Queries",
        type: "css",
        description: "Make it responsive.",
        order: 20,
        content: `@media (max-width: 600px) {
  body {
    background-color: lightblue;
  }
  .container {
    flex-direction: column;
  }
}`
    },

    // ==========================================
    // MODULE 3: JAVASCRIPT LOGIC (10 Lessons)
    // ==========================================
    {
        id: "js_01",
        slug: "js-01",
        title: "Variables & Constants",
        type: "js",
        description: "Store data in memory.",
        order: 21,
        content: `let score = 0;
const MAX_LIVES = 3;
var obsolete = "Don't use var";

score = 10;
console.log(score);`
    },
    {
        id: "js_02",
        slug: "js-02",
        title: "Data Types",
        type: "js",
        description: "Strings, Numbers, Booleans.",
        order: 22,
        content: `let name = "John";
let age = 30;
let isDev = true;

console.log(typeof name);
console.log(name + " is " + age);`
    },
    {
        id: "js_03",
        slug: "js-03",
        title: "Operators",
        type: "js",
        description: "Math and comparison.",
        order: 23,
        content: `let x = 10;
let y = 5;

let sum = x + y;
let isEqual = (x === 10);
let isBig = (x > y && y > 0);

console.log(sum, isEqual);`
    },
    {
        id: "js_04",
        slug: "js-04",
        title: "If / Else Statements",
        type: "js",
        description: "Make decisions in code.",
        order: 24,
        content: `let hour = 14;

if (hour < 12) {
  console.log("Good Morning");
} else if (hour < 18) {
  console.log("Good Afternoon");
} else {
  console.log("Good Evening");
}`
    },
    {
        id: "js_05",
        slug: "js-05",
        title: "Functions",
        type: "js",
        description: "Reusable blocks of code.",
        order: 25,
        content: `function multiply(a, b) {
  return a * b;
}

const result = multiply(5, 10);
console.log("5 x 10 = " + result);`
    },
    {
        id: "js_06",
        slug: "js-06",
        title: "Arrays",
        type: "js",
        description: "Lists of data.",
        order: 26,
        content: `let fruits = ["Apple", "Banana", "Orange"];

fruits.push("Grape");
console.log(fruits[0]); // Apple
console.log(fruits.length);`
    },
    {
        id: "js_07",
        slug: "js-07",
        title: "Objects",
        type: "js",
        description: "Key-value pairs.",
        order: 27,
        content: `const car = {
  make: "Tesla",
  model: "Model 3",
  year: 2022,
  drive: function() {
    console.log("Vroom!");
  }
};

console.log(car.make);`
    },
    {
        id: "js_08",
        slug: "js-08",
        title: "Loops",
        type: "js",
        description: "Repeat actions.",
        order: 28,
        content: `for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}

let j = 0;
while (j < 3) {
  console.log("While: " + j);
  j++;
}`
    },
    {
        id: "js_09",
        slug: "js-09",
        title: "DOM Selection",
        type: "js",
        description: "Select HTML elements.",
        order: 29,
        content: `// Assuming <div id="demo"></div>
const element = document.getElementById("demo");
element.innerText = "Changed by JS!";
element.style.color = "red";`
    },
    {
        id: "js_10",
        slug: "js-10",
        title: "Event Listeners",
        type: "js",
        description: "React to user actions.",
        order: 30,
        content: `const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  alert("Button Clicked!");
  btn.style.backgroundColor = "green";
});`
    },

    // ==========================================
    // MODULE 4: MINI PROJECTS (3 Projects)
    // ==========================================
    {
        id: "proj_01",
        slug: "proj-01",
        title: "Project: Color Flipper",
        type: "js",
        description: "Build a button that changes the background color randomly.",
        order: 31,
        content: `const colors = ["red", "green", "blue", "purple"];
const btn = document.getElementById("flip-btn");

btn.addEventListener("click", () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
    console.log("Changed to " + randomColor);
});`
    },
    {
        id: "proj_02",
        slug: "proj-02",
        title: "Project: Counter App",
        type: "js",
        description: "Create a simple counter.",
        order: 32,
        content: `let count = 0;
const display = document.getElementById("count-display");

function increment() {
    count++;
    update();
}

function decrement() {
    count--;
    update();
}

function update() {
    display.innerText = count;
}`
    },
    {
        id: "proj_03",
        slug: "proj-03",
        title: "Project: To-Do List Logic",
        type: "js",
        description: "The logic for adding items to a list.",
        order: 33,
        content: `function addTodo(text) {
    const list = document.getElementById("todo-list");
    const item = document.createElement("li");
    
    item.innerText = text;
    item.onclick = function() {
        this.style.textDecoration = "line-through";
    };
    
    list.appendChild(item);
}

addTodo("Learn JS");
addTodo("Build Apps");`
    }
];
