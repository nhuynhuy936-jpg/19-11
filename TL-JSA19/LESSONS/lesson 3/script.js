let result = 0 / 0; //Chia một số cho 0
console.log(result); //Output: NaN

let invalidOperation = 'hello' * 10; //Phép toán không hợp lệ giữa chuỗi và số
console.log(invalidOperation); //Output: NaN

let positiveInfinity = 1 / 0; // Chia số dương cho số 0
console.log(positiveInfinity); // Output: Infinity

let negativeInfinity = -1 / 0; // Chia số âm cho số 0
console.log(negativeInfinity); // Output: -Infinity

//Phép cộng//
console.log(4+3);

//Phép trừ
console.log(7-5);

//Phép nhân
console.log(5*2);

//Phép chia bình thường
console.log(10/3); //Giải quyết: Bài toán chia hết -> số dư 0

//Phép chia lấy dư
console.log(6%5);

//Phép chia lấy nguyên
let results = 10/3;
console.log(Math.trunc(results)) //.trunc giúp cắt bỏ phần thập phân

let num1 = 1;
let num2 = '1';

//So sánh bằng (==) xét giá trị có bằng?
console.log(num1 == num2) //Thử num2 về number -> '1' -> 1 == 1 -> true

//So sánh khác (!=) xét giá trị có khác?
console.log(num1 != num2) //false

//So sánh bằng nghiêm ngặt (===) -> xét giá trị và kiểu dữ liệu có bằng?
console.log(num1 === num2) //num1 và num2 cùng giá trị là 1 nhưng cả 2 khác kiểu dữ liệu

//So sánh khác nghiêm ngặt (!==) -> xét giá trị hoặc kiểu dữ liệu có khác?
console.log(num1 !== num2) //true (do cùng giá trị là 1 nhưng khác kiểu giá trị)

//Toán tử logic 

console.log(1 != 2 && 3<4) // True and true -> true

console.log(1>2 || 3<4) //chỉ sai khi tất cả đều sai

console.log(!(1!=2))

//Điều kiện
let x = -5
if(x>0) {
    console.log('Số dương')
    }

else if (x<0) {
    console.log('Số âm')
}
else {
    console.log('Số 0')
}

//Vòng lặp: việc lặp đi lặp lại 
//Vòng lặp biết số lần thực hiện (for)
for (let i = 1; i <10; i++) {
    console.log(i);
    }