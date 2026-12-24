// -------------------- ELEMENTS --------------------

const themeToggle = document.getElementById("themeToggle")
const noteForm = document.getElementById("noteForm")
const notesGrid = document.getElementById("notesGrid")

const noteTitle = document.getElementById("noteTitle")
const noteCategory = document.getElementById("noteCategory")
const noteContent = document.getElementById("noteContent")

const searchInput = document.getElementById("searchInput")


// -------------------- THEME --------------------

const savedTheme = localStorage.getItem("theme")

if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark")

    const icon = themeToggle.querySelector("i")
    icon.classList.replace("fa-moon", "fa-sun")
}

themeToggle.addEventListener("click", () => {

    const icon = themeToggle.querySelector("i")

    if (document.body.hasAttribute("data-theme")) {

        document.body.removeAttribute("data-theme")
        icon.classList.replace("fa-sun", "fa-moon")

        localStorage.setItem("theme", "light")

    } else {

        document.body.setAttribute("data-theme", "dark")
        icon.classList.replace("fa-moon", "fa-sun")

        localStorage.setItem("theme", "dark")
    }
})


// -------------------- NOTES ARRAY --------------------

let notes = JSON.parse(localStorage.getItem("notes")) || []


// -------------------- CREATE CARD --------------------

function createNoteCard(note) {

    const card = document.createElement("div")

    card.classList.add("note-card")

    // Store note ID on the card
    card.dataset.id = note.id

    card.innerHTML = `
        <div>
            <div class="note-header">

                <h3 class="note-title">
                    ${note.title}
                </h3>

                <span class="note-category">
                    ${note.category}
                </span>

            </div>

            <p class="note-content">
                ${note.content}
            </p>
        </div>

        <div class="note-footer">

            <span>${note.date}</span>

            <div class="note-actions">

                <button class="edit-btn" title="Edit">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>

                <button class="delete-btn" title="Delete">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>
    `

    // DELETE
    const deleteBtn = card.querySelector(".delete-btn")

    deleteBtn.addEventListener("click", () => {

        // Remove from array
        notes = notes.filter((item) => item.id !== note.id)

        // Update localStorage
        localStorage.setItem("notes", JSON.stringify(notes))

        // Remove card from screen
        card.remove()
    })


    // EDIT
    const editBtn = card.querySelector(".edit-btn")

    editBtn.addEventListener("click", () => {

        // Put note data back into form
        noteTitle.value = note.title
        noteCategory.value = note.category
        noteContent.value = note.content

        // Delete old note first
        notes = notes.filter((item) => item.id !== note.id)

        localStorage.setItem("notes", JSON.stringify(notes))

        // Remove old card
        card.remove()

        // Put cursor in title
        noteTitle.focus()
    })


    notesGrid.appendChild(card)
}


// -------------------- LOAD SAVED NOTES --------------------

notes.forEach((note) => {
    createNoteCard(note)
})


// -------------------- ADD NOTE --------------------

noteForm.addEventListener("submit", (event) => {

    event.preventDefault()

    const newNote = {

        id: Date.now(),

        title: noteTitle.value.trim(),

        category: noteCategory.value,

        content: noteContent.value.trim(),

        date: new Date().toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric"
        })
    }


    // Add object to array
    notes.push(newNote)


    // Save array
    localStorage.setItem("notes", JSON.stringify(notes))


    // Display card
    createNoteCard(newNote)


    // Clear form
    noteForm.reset()
})


// -------------------- SEARCH --------------------

searchInput.addEventListener("input", () => {

    const searchText = searchInput.value.toLowerCase().trim()

    // Clear cards
    notesGrid.innerHTML = ""


    // Find matching notes
    const filteredNotes = notes.filter((note) => {

        return (
            note.title.toLowerCase().includes(searchText) ||
            note.content.toLowerCase().includes(searchText)
        )
    })


    // Display matching notes
    filteredNotes.forEach((note) => {
        createNoteCard(note)
    })
})