const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqkWbFRAOaXn277UKB_9g7gV7Z2e-XwzgBzTF64c4Yn4ezkwO7MvIoYRchY0ajyc7b92XTNdu7ULqp/pub?gid=0&single=true&output=csv";

// Parse CSV string into array of objects
const parseCSV = (csvText) => {
  // Handle different line endings (Windows \r\n, Mac \r, Unix \n)
  const lines = csvText.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  const headers = parseCSVLine(lines[0]);

  const data = [];
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === "") continue;

    const values = parseCSVLine(lines[i]);
    const row = {};

    headers.forEach((header, index) => {
      let value = values[index] || "";

      // Parse trainings JSON
      if (header === "trainings" && value) {
        try {
          value = JSON.parse(value);
        } catch (e) {
          value = [];
        }
      }

      row[header.trim()] = value;
    });

    data.push(row);
  }

  return data;
};

// Parse a single CSV line handling quoted fields
const parseCSVLine = (line) => {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
};

// Fetch and parse data from Google Sheets
export const fetchEmployees = async () => {
  try {
    console.log("Fetching data from Google Sheets...");
    const response = await fetch(SHEET_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const csvText = await response.text();
    console.log("CSV received, length:", csvText.length);

    const employees = parseCSV(csvText);
    console.log("Parsed employees:", employees.length, employees);

    return employees;
  } catch (error) {
    console.error("Error fetching sheet data:", error);
    return [];
  }
};

export default fetchEmployees;
