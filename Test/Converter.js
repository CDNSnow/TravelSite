const fs = require("fs");
const vm = require("vm");
const path = require("path");

// Usage:
// node convert-config.js old-config.js new-config.js

const inputFile = process.argv[2] || "config.old";
const outputFile = process.argv[3] || "config.js";

if (!inputFile) {
    console.error(
        "Usage: node convert-config.js old-config.js [new-config.js]"
    );
    process.exit(1);
}

// Read the old configuration.
const source = fs.readFileSync(inputFile, "utf8");

// Execute it in an isolated context.
const context = {};
vm.createContext(context);

try {
    new vm.Script(source, { filename: inputFile })
        .runInContext(context, { timeout: 2000 });
} catch (error) {
    console.error("Could not read the old configuration:");
    console.error(error.message);
    process.exit(1);
}

// Check the old configuration.
if (!Array.isArray(context.pictures)) {
    console.error("The old configuration has no pictures array.");
    process.exit(1);
}

if (!context.texts || typeof context.texts !== "object") {
    console.error("The old configuration has no texts array.");
    process.exit(1);
}

// Convert the old indexed texts array into a normal array.
const captions = context.pictures.map((picture, index) => {
    const text = context.texts[index];

    if (typeof text !== "string") {
        console.warn(
            `Warning: Missing caption for picture ${index + 1}: ${picture}`
        );
        return "";
    }

    return text;
});

// Convert navigation settings only when they are arrays.
// The old sample uses strings for links and hrefs, not arrays.
const links = Array.isArray(context.links)
    ? context.links
    : [];

const hrefs = Array.isArray(context.hrefs)
    ? context.hrefs
    : [];

// Construct the new configuration.
const config = {
    title: context.header || path.basename(inputFile, ".js"),
    header: context.header || "",
    links: links,
    hrefs: hrefs,
    pictures: context.pictures,
    captions: captions
};

// Generate JavaScript, preserving special characters safely.
const output =
    "const config = " +
    JSON.stringify(config, null, 4) +
    ";\n";

fs.writeFileSync(outputFile, output, "utf8");

console.log(`Converted ${context.pictures.length} pictures.`);
console.log(`Output written to: ${outputFile}`);
