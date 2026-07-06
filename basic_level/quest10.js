function isLeapYear(year) {
    if (year % 400 === 0) {
        return true;
    } else if (year % 100 === 0) {
        return false;
    } else if (year % 4 === 0) {
        return true;
    } else {
        return false;
    }
}

let year = 2024;

if (isLeapYear(year)) {
    console.log("Leap Year");
} else {
    console.log("Not a Leap Year");
}