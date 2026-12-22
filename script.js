import { db } from "./firebase.js";

/* =================================
   JULIA'S BIRTHDAY WEBSITE
================================= */

// =================================
// 1. BIRTHDAY BUTTON
// =================================

const surpriseButton = document.getElementById("surpriseButton");
const memoriesSection = document.getElementById("memories");

surpriseButton.addEventListener("click", function() {

    memoriesSection.scrollIntoView({
        behavior: "smooth"
    });

});


// =================================
// 2. MAILBOX ELEMENTS
// =================================

const envelopeButton = document.getElementById("envelopeButton");
const mailboxContent = document.getElementById("mailboxContent");

const letterForm = document.getElementById("letterForm");
const letterTitle = document.getElementById("letterTitle");
const letterMessage = document.getElementById("letterMessage");

const letterList = document.getElementById("letterList");

const formHeading = document.getElementById("formHeading");
const cancelEdit = document.getElementById("cancelEdit");


// =================================
// 3. LETTER STORAGE
// =================================

// Temporary storage on this browser only.

let letters = JSON.parse(
    localStorage.getItem("juliaLetters") || "[]"
);

let editingLetterId = null;


/* =================================
   EXPORT LETTER BACKUP
================================= */

const exportButton = document.getElementById("exportLetters");

exportButton.addEventListener("click", function() {

    if (letters.length === 0) {
        alert("There are no letters to back up yet!");
        return;
    }

    // Convert letters into JSON text
    const backupData = JSON.stringify(letters, null, 4);

    // Prepare the downloadable file
    const blob = new Blob([backupData], {
        type: "application/json"
    });

    const downloadURL = URL.createObjectURL(blob);

    // Create a temporary download link
    const downloadLink = document.createElement("a");

    downloadLink.href = downloadURL;
    downloadLink.download = "julia-letters-backup.json";

    document.body.appendChild(downloadLink);

    // Download the backup
    downloadLink.click();

    // Clean up
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(downloadURL);

    alert("Your letters have been backed up successfully! ♡");

});



// =================================
// 4. OPEN MAILBOX
// =================================

envelopeButton.addEventListener("click", function() {

    mailboxContent.hidden = !mailboxContent.hidden;

    envelopeButton.classList.toggle(
        "open",
        !mailboxContent.hidden
    );

    if (!mailboxContent.hidden) {

        displayLetters();

        mailboxContent.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

});


// =================================
// 5. SAVE LETTERS
// =================================

function saveLetters() {

    localStorage.setItem(
        "juliaLetters",
        JSON.stringify(letters)
    );

}


// =================================
// 6. DISPLAY LETTERS
// =================================

function displayLetters() {

    letterList.replaceChildren();

    if (letters.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "No letters yet. Maybe you can write the first one? ♡";

        letterList.appendChild(emptyMessage);

        return;

    }

    letters.forEach(function(letter) {

        const card = document.createElement("div");
        card.className = "letter-card";

        const date = document.createElement("small");

        date.className = "letter-date";

        date.textContent = letter.date || "Previously written ♡";

        const title = document.createElement("h4");
        title.textContent = letter.title;

        const message = document.createElement("p");
        message.textContent = letter.message;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editLetter(letter.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteLetter(letter.id);
        });

        const actions = document.createElement("div");
        actions.className = "letter-actions";

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        card.appendChild(date);
        card.appendChild(title);
        card.appendChild(message);
        card.appendChild(actions);

        letterList.appendChild(card);

    });

}


// =================================
// 7. CREATE A NEW LETTER
// =================================

letterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newTitle = letterTitle.value.trim();
    const newMessage = letterMessage.value.trim();

    if (!newTitle || !newMessage) {
        return;
    }

    if (editingLetterId !== null) {

        const letter = letters.find(function(item) {
            return item.id === editingLetterId;
        });

        if (letter) {
            letter.title = newTitle;
            letter.message = newMessage;
        }

    } else {

    const newLetter = {
        id: Date.now(),
        title: newTitle,
        message: newMessage,

        date: new Date().toLocaleDateString("en-PH", {
            year: "numeric",
            month: "long",
            day: "numeric"
        })
    };

        letters.unshift(newLetter);

    }

    saveLetters();

    displayLetters();

    resetForm();

});


// =================================
// 8. EDIT A LETTER
// =================================

function editLetter(id) {

    const letter = letters.find(function(item) {
        return item.id === id;
    });

    if (!letter) return;

    editingLetterId = id;

    letterTitle.value = letter.title;
    letterMessage.value = letter.message;

    formHeading.textContent = "Edit Your Letter ♡";

    document.getElementById("saveLetter").textContent = "Update Letter ♡";

    letterForm.scrollIntoView({
        behavior: "smooth"
    });

}


// =================================
// 9. DELETE A LETTER
// =================================

function deleteLetter(id) {

    const confirmed = confirm("Are you sure you want to delete this letter?");

    if (!confirmed) return;

    letters = letters.filter(function(letter) {
        return letter.id !== id;
    });

    saveLetters();

    displayLetters();

    if (editingLetterId === id) {
        resetForm();
    }

}


// =================================
// 10. RESET THE FORM
// =================================

function resetForm() {

    letterForm.reset();

    editingLetterId = null;

    formHeading.textContent = "Write a New Letter ♡";

    document.getElementById("saveLetter").textContent = "Save Letter ♡";

}


// =================================
// 11. CANCEL EDITING
// =================================

cancelEdit.addEventListener("click", function() {

    resetForm();

});


// ===================================
// PIN ACCESS SYSTEM
// ===================================

const correctPin = "1228"; // Replace 1234 with your chosen PIN

const pinScreen = document.getElementById("pinScreen");
const pinInput = document.getElementById("pinInput");
const pinButton = document.getElementById("pinButton");
const pinError = document.getElementById("pinError");

// Allow numeric digits only
pinInput.addEventListener("input", function () {
    pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 4);
});

// Check the entered PIN
function checkPin() {
    if (pinInput.value === correctPin) {
        pinScreen.style.display = "none";
    } else {
        pinError.textContent = "NOT THE RIGHT PIN DUMDUM 😾";
        pinInput.value = "";
        pinInput.focus();
    }
}

// Unlock using the button
pinButton.addEventListener("click", checkPin);

// Also allow pressing Enter
pinInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkPin();
    }
});
