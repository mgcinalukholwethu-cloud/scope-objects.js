// Create a Global Variable called globalCount
let globalCount = 0;

// Create a function demonstrating local scope
function showLocalScope() {
    let localCount = 5;
    console.log("Inside showLocalScope - localCount:", localCount);
    console.log("Inside showLocalScope - globalCount:", globalCount);
}

// Function modifying both global and local variable
function modifyCounts() {
    globalCount += 1;
    let localCount = 10;
    console.log("Inside modifyCounts - modified globalCount:", globalCount);
    console.log("Inside modifyCounts - modified localCount:", localCount);
}

// Creating a Student constructor function
function Student(name, surname, age, course, resAddress) {
    this.name = name;
    this.surname = surname;
    this.age = age;
    this.course = course;
    this.resAddress = resAddress;
    this.introduce = function() {
        return `Hi, I am ${this.name} ${this.surname}, ${this.age} years old, studying ${this.course}, living at ${this.resAddress}.`;
    };
}

// Creating several student instances
const student1 = new Student("Lukho", "Gcaki", 22, "Business Informatics", "Rise Cape Station");
const student2 = new Student("Athi", "Rasha", 23, "Business Application", "N&J Woodstock");
const student3 = new Student("Simthandile", "Nqayi", 21, "Applied Business Law", "Catsville Salt River");
const student4 = new Student("Akhona", "Yata", 20, "Medicine", "Hanover, District 6");

// Create an object literal with nested properties
const university = {
    name: "University of Western Cape",
    location: {
        city: "Cape Town",
        country: "South Africa"
    }
};
university.faculties = {
    law: {
        head: "Dr. Mokoena",
        courses: ["Business Law", "Banking Law", "Delict"]
    },
    Business_Management: {
        HOD: "Dr. Lububu",
        courses: ["Business Application", "Business Informatics", "Database Management"]
    },
    Clinical_sciences: {
        HOD: "Prof. Naidoo",
        courses: ["Internal Medicine", "Surgery", "Pediatrics", "Psychiatry"]
    }
};
