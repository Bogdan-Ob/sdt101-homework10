const students = ["Bohdan", "Anya", "Ilia", "Sasha", "John"];

for (let name of students) {
    console.log(name.toUpperCase());
}

students.push("Johnny");
console.log("Updated list:", students);