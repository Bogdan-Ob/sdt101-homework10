const hobby = {
    name: "Video Games",
    isIndoor: true,
    weeklyHours: 40,
    tools: ["PC", "Mouse", "Keyboard", "Headset"],
    
    getHobbySummary() {
        const place = this.isIndoor ? "indoor" : "outdoor";
        return `I enjoy ${this.name}. It's an ${place} hobby. I spend ${this.weeklyHours} hours/week using ${this.tools.join(", ")}.`;
    }
};

console.log(hobby.getHobbySummary());