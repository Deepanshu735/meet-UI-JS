// for (let i = 1; i <= 5; i++) {
//   let res = "";
//   for (j = 1; j <= i; j++) {
//     // console.log("i", j);
//     res = res + 1;
//   }
//   console.log(res);
//   //   console.log("Next Loop start");
// }

// for (let i = 1; i <= 5; i++) {
//   let res = "";
//   for (j = 1; j <= i; j++) {
//     // console.log("i", j);
//     res = res + j;
//   }
//   console.log(res);
//   //   console.log("Next Loop start");
// }

// let num = 5;
//     let result = 0;

//     for (let i = 1; i <= num; i++) {
//         result = result * 10 + i;
//         console.log(result);
//     }

// for (let i = 5; i >= 1; i--) {
//   let res = "";
//   for (let j = i; j >= i; j--) {
//     res = res + j;
//   }
//   console.log(res);
// }

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } 
  else if (i % 3 === 0) {
    console.log("Fizz");
  } 
  else if (i % 5 === 0) {
    console.log("Buzz");
  } 
  else {
    console.log(i);
  }
}