
// Import the file system module from Node.js.
import fs from "node:fs";

// Import the path module from Node.js.
import path from "node:path";

// Get the location of notes.json.
const filePath = path.join(process.cwd(), "notes.json");

// Function to load all saved notes.
export function loadNotes() {

    // Check whether notes.json exists.
    if (!fs.existsSync(filePath)) {

        // If it does not exist, return an empty array.
        return [];
    }

    // Read the content of notes.json.
    const data = fs.readFileSync(filePath, "utf8");

    // Convert the JSON text into a JavaScript array.
    return JSON.parse(data);
}


// Function to save notes into notes.json.
export function saveNotes(notes) {

    // Convert the JavaScript array into formatted JSON text.
    const data = JSON.stringify(notes, null, 2);

    // Write the JSON text into notes.json.
    fs.writeFileSync(filePath, data, "utf8");

}
