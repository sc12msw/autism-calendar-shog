const fs = require('fs');
const path = require('path');

// --- Configuration ---
const OUTPUT_FILE = path.join(__dirname, '../public/schedule.csv');

// --- Day Constants (0 = Sunday, 1 = Monday, ..., 6 = Saturday) ---
const SUNDAY = 0;
const MONDAY = 1;
const TUESDAY = 2;
const WEDNESDAY = 3;
const THURSDAY = 4;
const FRIDAY = 5;
const SATURDAY = 6;

// --- Helper to create a base event object ---
function createEventBase(title, startHour, startMinute, endHour, endMinute, energy) {
    return { title, startHour, startMinute, endHour, endMinute, energy };
}

const scheduleDefinitions = [
    {
        event: createEventBase("Brush Teeth and Morning Routine", 6, 30, 7, 0, -1),
        repeatType: 'daily'
    },
    {
        event: createEventBase("Wind-down", 21, 0, 22, 0, 2),
        repeatType: 'daily'
    },
    {
        event: createEventBase("Dinner", 19, 0, 20, 0, 0),
        repeatType: 'daily'
    },
    {
        event: createEventBase("Focused Work Block 1", 9, 0, 10, 30, -2),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Short Break / Sensory Reset", 10, 30, 11, 0, 2),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Focused Work Block 2", 11, 0, 13, 0, -2),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Lunch Break", 13, 0, 14, 0, 1),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Meetings / Collaborative Work", 14, 0, 15, 30, -2),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Snack & Hydrate", 15, 30, 16, 0, 1),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Focused Work Block 3", 16, 0, 18, 0, -2),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Decompression Time", 18, 0, 19, 0, 4),
        repeatType: 'weekday'
    },
    {
        event: createEventBase("Relaxed Morning", 8, 0, 9, 30, 0),
        repeatType: 'weekend'
    },
    {
        event: createEventBase("Household Chores", 9, 30, 12, 0, -3),
        repeatType: 'weekend'
    },
    {
        event: createEventBase("Lunch", 12, 0, 13, 0, 1),
        repeatType: 'weekend'
    },
    {
        event: createEventBase("Evening Relaxation", 20, 0, 21, 0, 2),
        repeatType: 'weekend'
    },
    { event: createEventBase("Gym", 7, 0, 9, 0, -2), day: MONDAY },
    { event: createEventBase("Run/Cardio", 7, 0, 9, 0, -2), day: TUESDAY },
    { event: createEventBase("Gym", 7, 0, 9, 0, -2), day: WEDNESDAY },
    { event: createEventBase("Run/Cardio", 7, 0, 9, 0, -2), day: THURSDAY },
    { event: createEventBase("Gym", 7, 0, 9, 0, -2), day: FRIDAY },
    { event: createEventBase("Run/Cardio", 7, 0, 9, 0, -2), day: SATURDAY },
    { event: createEventBase("Gym", 13, 0, 16, 0, -2), day: SUNDAY },
];

function buildScheduleCSV(definitions) {
    const header = "title,startHour,startMinute,endHour,endMinute,energy,day,repeat-weekday,repeat-weekend\n";
    let csvContent = header;

    definitions.forEach(def => {
        const { event, repeatType, day } = def;
        const repeatWeekday = repeatType === 'weekday' || repeatType === 'daily';
        const repeatWeekend = repeatType === 'weekend' || repeatType === 'daily';
        const dayVal = day !== undefined ? day : '';
        
        const row = `"${event.title.replace(/"/g, '""')}",${event.startHour},${event.startMinute},${event.endHour},${event.endMinute},${event.energy},${dayVal},${repeatWeekday},${repeatWeekend}\n`;
        csvContent += row;
    });

    return csvContent;
}

const csvOutput = buildScheduleCSV(scheduleDefinitions);

try {
    fs.writeFileSync(OUTPUT_FILE, csvOutput);
    console.log(`Successfully generated schedule to ${OUTPUT_FILE}`);
} catch (error) {
    console.error(`Error writing schedule file: ${error.message}`);
}
