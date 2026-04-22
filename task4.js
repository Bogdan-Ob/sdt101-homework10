function checkNumberType(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

console.log(checkNumberType(10));
console.log(checkNumberType(-5));
console.log(checkNumberType(0));