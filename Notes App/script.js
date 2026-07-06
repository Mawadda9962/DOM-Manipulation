let notes = [];

const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const notesContainer = document.getElementById("notesContainer");

// Add Note Button
addBtn.addEventListener("click", addNote);

// Search Input
searchInput.addEventListener("input", function () {
    searchNotes(searchInput.value);
});

// Add Note
function addNote(){

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if(title === ""){
        alert("Please enter a title.");
        return;
    }

    const note = {

        id: Date.now(),
        title: title,
        content: content

    };

    notes.push(note);

    saveNotes();

    renderNotes();

    titleInput.value = "";
    contentInput.value = "";

}

// Render Notes
function renderNotes(notesList = notes){

    notesContainer.innerHTML = "";

    notesList.forEach(function(note){

        const card = document.createElement("div");
        card.classList.add("note-card");
        card.dataset.noteId = note.id;

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        card.appendChild(title);
        card.appendChild(content);
        card.appendChild(deleteBtn);

        notesContainer.appendChild(card);

    });

}

// Event Delegation
notesContainer.addEventListener("click", function(event){

    if(event.target.classList.contains("delete-btn")){

        const card = event.target.parentElement;

        const noteId = Number(card.dataset.noteId);

        deleteNote(noteId);

    }

});

// Delete Note
function deleteNote(noteId){

    notes = notes.filter(function(note){

        return note.id !== noteId;

    });

    saveNotes();

    renderNotes();

}

// Save Notes
function saveNotes(){

    localStorage.setItem("notesData", JSON.stringify(notes));

}

// Load Notes
function loadNotes(){

    const savedNotes = localStorage.getItem("notesData");

    if(savedNotes){

        notes = JSON.parse(savedNotes);

    }
    else{

        notes = [];

    }

    renderNotes();

}

// Search Notes
function searchNotes(query){

    query = query.toLowerCase();

    const filteredNotes = notes.filter(function(note){

        return note.title.toLowerCase().includes(query) ||

               note.content.toLowerCase().includes(query);

    });

    renderNotes(filteredNotes);

}

// Load saved notes when page opens
loadNotes();