// Week 7 Day 4: Cards for my list (Tailwind)
// First: copy ALL your code from week-7/day-1-your-turn/script.js
// and paste it at the bottom of this file, under these steps.
// The Stuck? boxes are on the Moodle page.

// Step 1: one card per result
//   - Make a function called makeCard that takes item.
//   - Inside it: make name (books: item.title, actors: item.person.name).
//   - Make a div called card with the classes: bg-white rounded-xl shadow p-4
//   - Picture, only if it exists (see the table on Moodle). Classes:
//       w-full h-64 object-cover rounded-lg mb-3
//   - The name in an h2. Classes: text-lg font-semibold
//   - The info line in a p. Classes: text-sm text-slate-500
//   - Move your ★ Add button code from search() into makeCard. Classes:
//       mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100
//   - Put the h2, p and button inside card. Last line: return card.
//   - In search(), replace everything inside your forEach with:
//       results.appendChild(makeCard(item));

// Step 2: a grid (in index.html, not here)
//   - Give <div id="results"> the classes: grid gap-4 sm:grid-cols-2 lg:grid-cols-3

// Step 3: on my list = gold ring
//   - In makeCard, right after the card's classes:
//       if myList includes name, card.classList.add("ring-2", "ring-amber-400")
//   - In the ★ Add click, after addToList(name), add the same two classes.
//   - In showList(), delete the Bootstrap className line.

// Week 7 Day 2: YOUR list. Same 4 steps as the TV/Movie Journal, your own code.
// More help and Stuck? boxes are on the Moodle page.

//const searchBox = document.getElementById("search-box");
//const searchButton = document.getElementById("search-btn");
//const statusText = document.getElementById("status");
//const results = document.getElementById("results");
//const myListBox = document.getElementById("my-list");
//const clearButton = document.getElementById("clear-btn");

//let myList = [];


//async function search() {
    //console.log("Asking for:", searchBox.value);

 // const url = `https://openlibrary.org/search.json?q=${searchBox.value}`;
 // console.log("From URL:", url); 
  
 // const response = await fetch(url);
  //const data = await response.json();
  //console.log(data);
  //const items = data.docs;
    //results.textContent = "";
    //statusText.textContent = "";

    // Nothing found
   // if (items.length === 0) {
    //    statusText.textContent = "No results found.";
    //    return;
   // }
    

   // items.forEach(function (item) {
     //   results.appendChild(makeCard(item));
    
  //  });
    

   // function makeCard(item) {
   //     const name = item.title;

        // Get author information
     //   const author = item.author_name ? item.author_name.join(", ") : "Unknown Author";

    //    const card = document.createElement("div");

     //   card.className = "bg-white rounded-xl shadow p-4 list-group-item d-flex justify-content-between align-items-center list-group-item-action";
      //  if (item.author_image) {
      //      const picture = document.createElement("img");
       //     picture.src = `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`;
       //     picture.alt = name;
       //     picture.className = "w-full h-64 object-cover rounded-lg mb-3";
       //     card.appendChild(picture);
      //  }

       // card.textContent = name;

       // const title = document.createElement("h2");
       // title.className = "text-lg font-semibold";
       // title.textContent = name;
        
        
        //Display author
       // const authorText = document.createElement("span");
       // authorText.textContent = "__" + author;
       // card.appendChild(authorText);

        // Add button
       // const addButton = document.createElement("button");

       // addButton.className = "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";
//addButton.textContent = "★ Add";

       // addButton.addEventListener("click", function () {
       //     addToList(name);
      //  });

      //  card.appendChild(title);
      //  card.appendChild(addButton);
       // return card;

   // }
//}
//searchButton.addEventListener("click", search);

//function addToList(name) {
  //  if (myList.includes(name)) {
   //     return;
  //  }

  //  myList.push(name);

  //  localStorage.setItem("myList", JSON.stringify(myList));

  //  showList();
//}

//function showList() {
 //   myListBox.textContent = "";
  //  myList.forEach(function (name) {
   //     const card = document.createElement("div");
   //     card.className = "list-group-item list-group-item-action";
   //     card.textContent = `★ ${name}`;
   //     myListBox.appendChild(card);
    //});  
//}


//const saved = localStorage.getItem("myList");
//if (saved) {
  //  myList = JSON.parse(saved);
//}
//showList();

// FINISHED EARLY: Clear button
//clearButton.addEventListener("click", function () {
  //  myList = [];
    //localStorage.removeItem("myList");
    //showList();
//});

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];

function makeCard(item) {
    const name = item.title || "Untitled";
    const author = item.author_name
        ? item.author_name.join(", ")
        : "Unknown Author";

    const card = document.createElement("div");
    
    card.className = "bg-white rounded-xl shadow p-4 list-group-item list-group-item-action";


    if (myList.includes(name)) {
        card.classList.add("ring-2", "ring-amber-400");
    }

    // Open Library search results use cover_i for the cover ID.
    if (item.cover_i) {
        const picture = document.createElement("img");
        picture.src = `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`;
        picture.alt = `Cover of ${name}`;
        picture.className = "h-64 mx-auto rounded-lg mb-3";
        card.appendChild(picture);
    }

    const title = document.createElement("h2");
    title.className = "text-lg font-semibold";
    title.textContent = name;
    

    const authorText = document.createElement("span");
    authorText.textContent = author;
    card.appendChild(authorText);

    const addButton = document.createElement("button");
    addButton.className = "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";
    addButton.textContent = "★ Add";
    addButton.addEventListener("click", function () {
        addToList(name);
        card.classList.add("ring-2", "ring-amber-400");
    });

    card.appendChild(title);
    card.appendChild(addButton);
    return card;
}

async function search() {
    const query = searchBox.value.trim();

    results.textContent = "";
    statusText.textContent = "";

    if (!query) {
        statusText.textContent = "Enter a book title to search.";
        return;
    }

    const params = new URLSearchParams({ q: query });

    try {
        const response = await fetch(
            `https://openlibrary.org/search.json?${params}`
        );

        if (!response.ok) {
            throw new Error(`Search failed (${response.status})`);
        }

        const data = await response.json();
        const items = data.docs || [];

        if (items.length === 0) {
            statusText.textContent = "No results found.";
            return;
        }

        items.forEach(function (item) {
            results.appendChild(makeCard(item));
        });
    } catch (error) {
        console.error("Search error:", error);
        statusText.textContent = "Could not load search results. Please try again.";
    }
}

searchButton.addEventListener("click", search);

function addToList(name) {
    if (myList.includes(name)) {
        return;
    }

    myList.push(name);
    localStorage.setItem("myList", JSON.stringify(myList));
    showList();
}

function showList() {
    myListBox.textContent = "";

    myList.forEach(function (name) {
        const card = document.createElement("div");
        card.className = "list-group-item list-group-item-action";
        card.textContent = `★ ${name}`;
        myListBox.appendChild(card);
    });
}

const saved = localStorage.getItem("myList");
if (saved) {
    myList = JSON.parse(saved);
}
showList();

clearButton.addEventListener("click", function () {
    myList = [];
    localStorage.removeItem("myList");
    showList();
});

const noteName = document.getElementById("note-name");
const noteStars = document.getElementById("note-stars");
const noteText = document.getElementById("note-text");
const noteSaveButton = document.getElementById("note-save");
const notesBox = document.getElementById("notes");

let notes = [];

function saveNote() {
    const note = {
        name: noteName.value.trim(),
        stars: noteStars.value.trim(),
        text: noteText.value.trim(),
    }

    notes.unshift(note);
    
    localStorage.setItem("notes", JSON.stringify(notes));

    showNotes();
}    

noteSaveButton.addEventListener("click", saveNote);

function showNotes() {
    notesBox.textContent = "";

    notes.forEach(function (note) {
        const Card = document.createElement("div");
        Card.className = "bg-white rounded-xl shadow p-4 mb-4";

        const title = document.createElement("h3");
        title.textContent = note.name;

        const stars = document.createElement("p");
        stars.textContent = "★".repeat(note.stars);

        const text = document.createElement("p");
        text.textContent = note.text;   

        Card.appendChild(title);
        Card.appendChild(stars);
        Card.appendChild(text);

        notesBox.appendChild(Card);
       }); 
    }

    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
        notes = JSON.parse(savedNotes);
    }

    