// Cloud Notes App - Main JavaScript

// State management
let currentUser = null;
let editingNoteId = null;
let notesRef = null;

// DOM Elements
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const userInfo = document.getElementById('user-info');
const userPhoto = document.getElementById('user-photo');
const userName = document.getElementById('user-name');
const noteTitleInput = document.getElementById('note-title');
const noteContentInput = document.getElementById('note-content');
const addNoteBtn = document.getElementById('add-note-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');
const notesContainer = document.getElementById('notes-container');
const emptyState = document.getElementById('empty-state');
const notesCount = document.getElementById('notes-count');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupAuthListeners();
    setupEventListeners();
});

// Authentication Functions
function setupAuthListeners() {
    auth.onAuthStateChanged((user) => {
        currentUser = user;
        
        if (user) {
            // User is signed in
            loginBtn.style.display = 'none';
            userInfo.style.display = 'flex';
            userName.textContent = user.displayName || 'User';
            userPhoto.src = user.photoURL || 'https://via.placeholder.com/35';
            
            // Set up notes reference for this user
            notesRef = database.ref('notes/' + user.uid);
            loadNotes();
        } else {
            // User is signed out
            loginBtn.style.display = 'inline-block';
            userInfo.style.display = 'none';
            
            // Use public notes for anonymous users
            notesRef = database.ref('notes/public');
            loadNotes();
        }
    });
}

function signIn() {
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
        .then((result) => {
            console.log('Signed in successfully');
        })
        .catch((error) => {
            console.error('Sign in error:', error);
            alert('Sign in failed. Please try again.');
        });
}

function signOut() {
    auth.signOut()
        .then(() => {
            console.log('Signed out successfully');
        })
        .catch((error) => {
            console.error('Sign out error:', error);
        });
}

// Event Listeners
function setupEventListeners() {
    loginBtn.addEventListener('click', signIn);
    logoutBtn.addEventListener('click', signOut);
    addNoteBtn.addEventListener('click', handleAddOrUpdateNote);
    cancelEditBtn.addEventListener('click', cancelEdit);
    
    // Allow Enter key to submit (Ctrl+Enter for new line in textarea)
    noteTitleInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddOrUpdateNote();
        }
    });
}

// Note CRUD Operations
function handleAddOrUpdateNote() {
    const title = noteTitleInput.value.trim();
    const content = noteContentInput.value.trim();
    
    if (!title || !content) {
        alert('Please enter both title and content for your note.');
        return;
    }
    
    if (editingNoteId) {
        updateNote(editingNoteId, title, content);
    } else {
        addNote(title, content);
    }
}

function addNote(title, content) {
    const newNote = {
        title: title,
        content: content,
        timestamp: Date.now(),
        createdAt: new Date().toISOString()
    };
    
    notesRef.push(newNote)
        .then(() => {
            clearForm();
            console.log('Note added successfully');
        })
        .catch((error) => {
            console.error('Error adding note:', error);
            alert('Failed to add note. Please try again.');
        });
}

function updateNote(noteId, title, content) {
    notesRef.child(noteId).update({
        title: title,
        content: content,
        updatedAt: new Date().toISOString(),
        timestamp: Date.now()
    })
    .then(() => {
        clearForm();
        console.log('Note updated successfully');
    })
    .catch((error) => {
        console.error('Error updating note:', error);
        alert('Failed to update note. Please try again.');
    });
}

function deleteNote(noteId) {
    if (confirm('Are you sure you want to delete this note?')) {
        notesRef.child(noteId).remove()
            .then(() => {
                console.log('Note deleted successfully');
            })
            .catch((error) => {
                console.error('Error deleting note:', error);
                alert('Failed to delete note. Please try again.');
            });
    }
}

function editNote(noteId, title, content) {
    editingNoteId = noteId;
    noteTitleInput.value = title;
    noteContentInput.value = content;
    addNoteBtn.innerHTML = '<span class="btn-icon">✓</span> Update Note';
    cancelEditBtn.style.display = 'block';
    noteTitleInput.focus();
    
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEdit() {
    clearForm();
}

function clearForm() {
    noteTitleInput.value = '';
    noteContentInput.value = '';
    editingNoteId = null;
    addNoteBtn.innerHTML = '<span class="btn-icon">+</span> Add Note';
    cancelEditBtn.style.display = 'none';
}

// Load and Display Notes
function loadNotes() {
    // Listen for real-time updates
    notesRef.on('value', (snapshot) => {
        const notes = snapshot.val();
        displayNotes(notes);
    });
}

function displayNotes(notes) {
    notesContainer.innerHTML = '';
    
    if (!notes) {
        emptyState.style.display = 'block';
        notesCount.textContent = '0 notes';
        return;
    }
    
    emptyState.style.display = 'none';
    
    // Convert notes object to array and sort by timestamp (newest first)
    const notesArray = Object.entries(notes).map(([id, note]) => ({
        id,
        ...note
    })).sort((a, b) => b.timestamp - a.timestamp);
    
    notesCount.textContent = `${notesArray.length} note${notesArray.length !== 1 ? 's' : ''}`;
    
    // Create note cards
    notesArray.forEach(note => {
        const noteCard = createNoteCard(note);
        notesContainer.appendChild(noteCard);
    });
}

function createNoteCard(note) {
    const card = document.createElement('div');
    card.className = 'note-card';
    
    const date = new Date(note.timestamp);
    const formattedDate = formatDate(date);
    
    card.innerHTML = `
        <div class="note-header">
            <h3 class="note-title">${escapeHtml(note.title)}</h3>
            <div class="note-actions">
                <button class="note-btn edit-btn" onclick="editNote('${note.id}', '${escapeHtml(note.title).replace(/'/g, "\\'")}', '${escapeHtml(note.content).replace(/'/g, "\\'")}')">✏️</button>
                <button class="note-btn delete-btn" onclick="deleteNote('${note.id}')">🗑️</button>
            </div>
        </div>
        <p class="note-content">${escapeHtml(note.content)}</p>
        <div class="note-timestamp">${formattedDate}</div>
    `;
    
    return card;
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(date) {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minute${diffInMinutes !== 1 ? 's' : ''} ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
    
    // Format as date for older notes
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
}

// Make functions globally accessible for inline event handlers
window.editNote = editNote;
window.deleteNote = deleteNote;
