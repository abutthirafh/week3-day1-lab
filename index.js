import dayjs from "dayjs";  
// Import our storage functions.
import { loadNotes, saveNotes } from "./storage.js";


// Get the commands entered in the terminal.
const command = process.argv[2];

// Get the note text or note number.
const input = process.argv.slice(3);


// Load existing notes from notes.json.
const notes = loadNotes();


// ADD A NOTE
if (command === "add") {

    // Join the words entered in the terminal.
    const text = input.join(" ");

    // Check whether the user entered a note.
    if (!text.trim()) {

        console.log("Please enter a note.");

    } else {

        // Add the new note to the array.
        notes.push({
            text: text,
            date: dayjs().format("YYYY-MM-DD HH:mm:ss")
        });

        // Save the updated array.
        saveNotes(notes);

        console.log("Note added successfully!");
    }

}


// LIST ALL NOTES
else if (command === "list") {

    // Check whether there are saved notes.
    if (notes.length === 0) {

        console.log("No notes found.");

    } else {

        console.log("Your Notes:");

        // Print every note with its number.
        notes.forEach((note, index) => {

            console.log(
                `${index + 1}. ${note.text} (Added: ${note.date})`
            );

        });
    }

}


// REMOVE A NOTE
else if (command === "remove") {

    // Convert the entered number into a number.
    const noteNumber = Number(input[0]);

    // Check whether the number is valid.
    if (
        !Number.isInteger(noteNumber) ||
        noteNumber < 1 ||
        noteNumber > notes.length
    ) {

        console.log("Invalid note number.");

    } else {

        // Remove the selected note.
        const removedNote = notes.splice(noteNumber - 1, 1);

        // Save the updated notes.
        saveNotes(notes);

        console.log(`Removed: ${removedNote[0]}`);
    }

}


// HANDLE UNKNOWN COMMANDS
else {

    console.log("Unknown command.");

    console.log("Available commands:");

    console.log("node index.js add \"Your note\"");

    console.log("node index.js list");

    console.log("node index.js remove 1");

}
