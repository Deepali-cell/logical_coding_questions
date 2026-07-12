// let s = "()[]{}";
let s = "(]";

function isValidParanthesis(s) {
  let stack = [];

  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(" || s[i] === "[" || s[i] === "{") {
      stack.push(s[i]);
    } else {
      if (!stack.length) {
        return false;
      }
      if (
        (s[i] === ")" && stack.at(-1) === "(") ||
        (s[i] === "}" && stack.at(-1) === "{") ||
        (s[i] === "]" && stack.at(-1) === "[")
      ) {
        stack.pop();
      } else {
        return false;
      }
    }
  }
  return true;
}

if (isValidParanthesis(s)) {
  console.log("Valid paranthesis");
} else {
  console.log("Invalid paranthesis");
}
