class Hobby {
    constructor(name, isIndoor, weeklyHours) {
        this.name = name;
        this.isIndoor = isIndoor;
        this.weeklyHours = weeklyHours;
    }

    describe() {
        const type = this.isIndoor ? "indoor" : "outdoor";
        console.log(`My hobby is ${this.name}. It's an ${type} activity, and I spend ${this.weeklyHours} hours a week on it.`);
    }
}

const videoGaming = new Hobby("Video Games", true, 40);
const reading = new Hobby("Reading", true, 5);

videoGaming.describe();
reading.describe();