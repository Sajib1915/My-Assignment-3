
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

let output = newPrice(1500, 20);
console.log(output)
