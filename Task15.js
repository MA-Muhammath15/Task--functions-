function calculateTotal(p1, p2, p3, p4, p5) {

    let total = p1 + p2 + p3 + p4 + p5;

    return total;
}


function calculateFinalAmount(p1, p2, p3, p4, p5) {

    let total = calculateTotal(p1, p2, p3, p4, p5);

    if (total > 10000) {

        let discount = total * 10 / 100;

        let finalAmount = total - discount;

        return finalAmount;

    }
    else {

        return total;

    }
}


let result = calculateFinalAmount(3000, 2500, 2000, 2000, 1500);

console.log(result);