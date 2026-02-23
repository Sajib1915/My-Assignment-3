function finalScore(omr) {
    
    if (typeof omr !== 'object' || Array.isArray(omr) || omr === null) {
        return "Invalid";
    }

    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;


    if (right + wrong + skip !== 100) {
        return "Invalid";
    }

    
    let score = right - (wrong * 0.5);

    return Math.round(score);
}


let result = finalScore({ right: 67, wrong: 23, skip: 10 });
console.log(result);

