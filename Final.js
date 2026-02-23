//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if (
        typeof currentPrice !== 'number' ||
        typeof discount !== 'number' ||
        discount < 0 ||
        discount > 100
    ) {
        return "Invalid";
    }

    let discountAmount = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountAmount;

    return finalPrice.toFixed(3);
}

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
     if (typeof otp !== 'string') {
        return "Invalid";
    }

    if (otp.length === 8 && otp.startsWith("ph-")) {
        return true;
    } else {
        return false;
    }
}

//Problem-03: BCS Final Score Calculator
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

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    if (!Array.isArray(array)) {
    return "Invalid";
  }
  
  let haCount = 0;
  let naCount = 0;

  for (let vote of array) {
    if (vote === "ha") {
      haCount++;
    } else if (vote === "na") {
      naCount++;
    }
  }
  
  if (haCount > naCount) {
    return true;
  }
  else if (haCount === naCount) {
    return "equal";
  }
  else {
    return false;
  }
}

//Problem-05: Text Analyzer for an AI Company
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


