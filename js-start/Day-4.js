// const input = [1, 4, 6, 10, 3, 10];

// let maxNum =  0;
// for (let i =1; i< input.length; i++) {
//     const currentNUm =  input[i];
//     if (currentNUm > maxNum) {
//         maxNum = currentNUm;
//     }
//    let secondNum = input[0];

//     for (let i = 0; i < input.length; i++) {
//     const currentNum = input[i];

//    if (currentNum > maxNum) {
//         secondNum = maxNum;
//         maxNum = currentNum

//     }
// }
//     }
// console.log(maxNum);
// console.log(secondNum);

const input = [1, 4, 6, 10, 3, 10, 11, 2, 4, 2, 222, 2, 220];

let maxNo = input[0]; // 1
let secondMaxNo = "";
let thirdMaxNo = "";

for (let i = 0; i < input.length; i++) {
  const currVal = input[i];
  if (currVal > maxNo) {
    thirdMaxNo = secondMaxNo;
    secondMaxNo = maxNo;
    maxNo = currVal;
  } else if (currVal > secondMaxNo) {
    thirdMaxNo = secondMaxNo;
    secondMaxNo = currVal;
  } else if (currVal > thirdMaxNo) {
    thirdMaxNo = currVal;
  }
}

console.log({ maxNo, secondMaxNo, thirdMaxNo });
