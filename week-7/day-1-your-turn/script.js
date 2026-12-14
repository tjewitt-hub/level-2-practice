// Week 7 Day 2: YOUR list. Same 4 steps as the TV/Movie Journal, your own code.
// More help and Stuck? boxes are on the Moodle page.

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];


// Step 1: search and show each result with a ★ Add button
//   - Make an async function called search.
//   - Inside it: make url with backticks. Use your URL from Moodle and put
//     ${searchBox.value} where "dune" or "lauren" was.
//   - Fetch url into response, then response.json() into data.
//   - Make items: books use data.docs, actors use data.
//   - Set results.textContent to "".
//   - forEach over items:
//       - make name: books use item.title, actors use item.person.name
//       - make an li called row with the text name
//       - make a button called addButton with the text "★ Add".
//         When it is clicked, call addToList(name).
//       - put addButton inside row, then row inside results
//   - After the function: searchButton calls search on click.
async function search() {
    console.log("Asking for:", searchBox.value);

  const url = `https://openlibrary.org/search.json?q=${searchBox.value}`;
  console.log("From URL:", url); 
  
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);

    const items = data.docs;
    results.textContent = "";
    statusText.textContent = "";

    // Nothing found
    if (items.length === 0) {
        statusText.textContent = "No results found.";
        return;
    }

    items.forEach(function (item) {
        const name = item.title;

        // Get author information
        const author = item.author_name ? item.author_name.join(", ") : "Unknown Author";

        const row = document.createElement("li");

        row.className = "list-group-item d-flex justify-content-between align-items-center list-group-item-action";
        row.textContent = name;
        
        //Display author
        const authorText = document.createElement("span");
        authorText.textContent = "_____" + author;
        row.appendChild(authorText);

        // Add button
        const addButton = document.createElement("button");

        addButton.className = "btn btn-outline-dark btn-sm";
        addButton.textContent = "★ Add";

        addButton.addEventListener("click", function () {
            addToList(name);
        });
        row.appendChild(addButton);
        results.appendChild(row);

        if (items.length === 0) {
            statusText.textContent = "No results found.";
            return;
        }
    });
}
searchButton.addEventListener("click", search);

// Step 2: add a name to myList, and save it
//   - Make a function called addToList that takes name.
//   - Push name into myList.
//   - Save myList in localStorage as "myList" (use JSON.stringify).
//   - Call showList().
function addToList(name) {
    if (myList.includes(name)) {
        return;
    }

    myList.push(name);

    localStorage.setItem("myList", JSON.stringify(myList));

    showList();
}

// Step 3: show my list
//   - Make a function called showList.
//   - Set myListBox.textContent to "".
//   - forEach over myList: make an li called row with the text name.
//     Add row to myListBox.

function showList() {
    myListBox.textContent = "";
    myList.forEach(function (name) {
        const row = document.createElement("li");
        row.className = "list-group-item list-group-item-action";
        row.textContent = `★ ${name}`;
        myListBox.appendChild(row);
    });  
}



// Step 4: load my list when the page opens (not inside a function)
//   - Get "myList" from localStorage into a variable called saved.
//   - If saved has something, JSON.parse it into myList.
//   - Call showList().

const saved = localStorage.getItem("myList");
if (saved) {
    myList = JSON.parse(saved);
}
showList();

// FINISHED EARLY: Clear button
clearButton.addEventListener("click", function () {
    myList = [];
    localStorage.removeItem("myList");
    showList();
});