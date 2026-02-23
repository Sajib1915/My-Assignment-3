function analyzeText(str) {

    if (typeof str !== "string") {
        return "Invalid";
    }

    if (str === "") {
        return "Invalid";
    }

    let words = str.split(" ");
    let longestWord = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }

    let token = str.split(" ").join("").length;

    return {
        longwords: longestWord,
        token: token
    };
}