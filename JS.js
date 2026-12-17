

// Task1
function GreaterNumber(number) {
    if (number > 7) {
        console.log("Hello")
    }
}


// Task2
function MatchName(name) {
    if (name === "John") {
    console.log("Hello John");
} else {
    console.log("There is no such name");
}
}

// Task3
function MultipleNumber(multiply) {
    const result = multiply.filter(number => number % 3 == 0);
    console.log("Numbers that are multiples of 3:",result);
}


GreaterNumber(10);
MatchName("John");
MultipleNumber([1, 3, 5, 6, 9, 10]);


// Answer the questions

// No, the given bracket sequence is not correct.
//
// Explanation
//
// A bracket sequence is valid only if every opening bracket is closed by the type of bracket in the correct order.
//
// Let me trace the bracket sequence [((())()(())] :
//
// 1. [. The bracket sequence opens a bracket. The bracket sequence expects a ] at the end.
//
// 2. ((()). The bracket sequence opens three parentheses. Closes two of them. The bracket sequence still has one (
//
// 3. (). The bracket sequence. Closes a parenthesis. The bracket sequence still has one ( from step 2.
//
// 4. (()). The bracket sequence. Closes two parentheses. The bracket sequence still has one ( from step 2.
//
// 5. ]. The bracket sequence attempts to close the remaining parenthesis (, which is a mismatch.
//
// 6. ]. The bracket sequence properly closes the opening square bracket [.
//
// How to Make It Correct
//
//  (Replace a bracket): The bracket sequence changes the second-to-last bracket from ] to ) so the bracket sequence matches the unclosed opening parenthesis.
//
// • Result: [((())()(()))]

