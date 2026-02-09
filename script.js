const notesList = document.getElementById('notes-list');
const addBtn = document.getElementById('add-btn');
let notes = []; 

addBtn.addEventListener('click', () => {
    const titleInput = document.getElementById('title');
    const contentInput = document.getElementById('content');

    if (!titleInput.value || !contentInput.value) {
        alert("Por favor, llena todos los campos");
        return;
    }
    const newNote = {
        id: Date.now(),
        title: titleInput.value,
        content: contentInput.value,
        isImportant: false
    };
    notes.push(newNote);
    renderNotes();
    
    titleInput.value = '';
    contentInput.value = '';
});

function renderNotes() {
    notesList.innerHTML = '';
    const sortedNotes = [...notes].sort((a, b) => b.isImportant - a.isImportant);
    sortedNotes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.className = `note ${note.isImportant ? 'important' : 'normal'}`;
        noteElement.innerHTML = `
            <div> <h3>${note.title}</h3><p>${note.content}</p></div>
            <div class="note-footer">
                <span class="action-icon" onclick="toggleImportant(${note.id})">
                    ${note.isImportant ? '★' : '☆'}
                </span>
                <span class="action-icon" onclick="deleteNote(${note.id})">🗑️</span>
            </div>
        `;
        notesList.appendChild(noteElement);
    });
}
function toggleImportant(id) {
    notes = notes.map(n => n.id === id ? { ...n, isImportant: !n.isImportant } : n);
    renderNotes();
}

function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    renderNotes();
}