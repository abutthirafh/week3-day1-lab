import dayjs from "dayjs";
import { loadNotes, saveNotes } from "./storage.js";

const command = process.argv[2];
const input = process.argv.slice(3);

const notes = loadNotes();

// ADD A NOTE
if (command === "add") {
  const text = input.join(" ");

  if (!text.trim()) {
    console.log("Please enter a note.");
  } else {
    notes.push({
      text: text,
      date: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    });

    saveNotes(notes);
    console.log("Note added successfully!");
  }
}

// LIST ALL NOTES
else if (command === "list") {
  if (notes.length === 0) {
    console.log("No notes found.");
  } else {
    console.log("Your Notes:");

    notes.forEach((note, index) => {
      console.log(`${index + 1}. ${note.text} (Added: ${note.date})`);
    });
  }
}

// REMOVE A NOTE
else if (command === "remove") {
  const noteNumber = Number(input[0]);

  if (
    !Number.isInteger(noteNumber) ||
    noteNumber < 1 ||
    noteNumber > notes.length
  ) {
    console.log("Invalid note number.");
  } else {
    const removedNote = notes.splice(noteNumber - 1, 1);

    saveNotes(notes);
    console.log(`Removed: ${removedNote[0].text}`);
  }
}

// HANDLE UNKNOWN COMMANDS
else {
  console.log("Unknown command.");
  console.log("Available commands:");
  console.log('node index.js add "Your note"');
  console.log("node index.js list");
  console.log("node index.js remove 1");
}
