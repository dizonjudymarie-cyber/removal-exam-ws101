// Problem 1: Valid Parentheses
function isValidParentheses(str) {
    const stack = [];
    const pairs = {
        '(': ')',
        '[': ']',
        '{': '}'
    };

    for (let char of str) {
        // If opening bracket, push to stack
        if (pairs[char]) {
            stack.push(char);
        } else {
            // If closing bracket
            const last = stack.pop();
            if (pairs[last] !== char) {
                return false;
            }
        }
    }

    // Stack must be empty if all are matched
    return stack.length === 0;
}

// Test Cases (3+ required)
console.log('Test 1: "()" →', isValidParentheses("()"));       // true
console.log('Test 2: "()[]{}" →', isValidParentheses("()[]{}")); // true
console.log('Test 3: "(]" →', isValidParentheses("(]"));       // false
console.log('Test 4: "{[]}" →', isValidParentheses("{[]}"));   // true