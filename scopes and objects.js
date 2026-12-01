 // 1. CREATE A GLOBAL VARIABLE
let globalCount = 10;


// 2. FUNCTION THAT DEMONSTRATES LOCAL SCOPE
function localScope() {
    let localCount = 5;

    console.log("Local count: " + localCount);
    console.log("Global count: " + globalCount);
}

localScope();


// 3. FUNCTION THAT MODIFIES BOTH VARIABLES
function modifyVariables() {
    globalCount = globalCount + 1;

    let localCount = 5;
    localCount = localCount + 1;

    console.log("Updated local count: " + localCount);
    console.log("Updated global count: " + globalCount);
}

modifyVariables();


// 4. CREATE A STUDENT CONSTRUCTOR FUNCTION
function Student(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
}


// 5. CREATE SEVERAL STUDENT INSTANCES
let student1 = new Student("Emihle", "Nowalala", 20);
let student2 = new Student("Lizwa", "Mkokeli", 18);
let student3 = new Student("Mika", "Mandindi", 21);

console.log(student1);
console.log(student2);
console.log(student3);


// 6. CREATE AN OBJECT WITH NESTED PROPERTIES
let student = {
    name: "Emihle",
    age: 20,
    address: {
        city: "Cape Town",
        country: "South Africa"
    },
    course: {
        name: "Software Development",
        level: "NQF 5"
    }
};

console.log(student);
console.log(student.address.city);
console.log(student.course.name);
