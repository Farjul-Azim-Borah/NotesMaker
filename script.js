document.addEventListener("DOMContentLoaded", () => {
  const noteInput = document.getElementById("note-input");

  const addBtn = document.getElementById("add-btn");

  const notesContainer = document.getElementById("notes-container");

  
  let notes = JSON.parse(localStorage.getItem("notes")) || [];


  renderNotes();


  addBtn.addEventListener("click", () => {
    const text = noteInput.value.trim();

    if (text === "") return;

    const note = {
      id: Date.now(),

      text: text,

      createdAt: new Date().toISOString(),
    };

    notes.push(note);

    saveNotes();

    renderNotes();

    noteInput.value = "";
  });


  function renderNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note) => {
      const div = document.createElement("div");

      div.classList.add("note");

      div.innerHTML = `
                <div class="note-content">

                    <p class="note-text">
                        ${note.text}
                    </p>

                    <small class="timestamp">
                        ${formatDate(note.createdAt)}
                    </small>

                </div>

                <button
                    class="delete-btn"
                    data-id="${note.id}"
                >
                    Delete
                </button>
            `;

      notesContainer.appendChild(div);
    });
  }

  notesContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const id = Number(e.target.dataset.id);
      notes = notes.filter((note) => note.id !== id);

      saveNotes();
      renderNotes();
    }
  });

  function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
  }


  function formatDate(dateString) {
    const date = new Date(dateString);

    const now = new Date();

    const yesterday = new Date();

    yesterday.setDate(now.getDate() - 1);

    const time = date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Today
    if (date.toDateString() === now.toDateString()) {
      return time;
    }

    // Yesterday
    if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday ${time}`;
    }

    // Older dates
    return `
            ${date.toLocaleDateString()}
            ${time}
        `;
  }
});
