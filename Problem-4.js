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

console.log(gonoVote(["ha", "na", "ha", "na"])); // equal
console.log(gonoVote(["ha", "na", "na"]));      // false
console.log(gonoVote(["ha", "ha", "ha", "na"]));// true
console.log(gonoVote("ha, na"));                // Invalid
console.log(gonoVote(12345));                   // Invalid