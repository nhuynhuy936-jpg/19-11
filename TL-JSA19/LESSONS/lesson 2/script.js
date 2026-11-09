console.log("Xin chào") 
// nội dung phải nằm trong ngoặc kép hoặc đơn
console.clear()
// biến (variable) là nơi lưu trữ thông tin 
// let, var, const (keyword) 
// cách khai báo biến: <keyword> <tên biến> = <giá trị>
    let name = 'Nguyễn Ngọc Như Ý'     //string -> Chuỗi là những phần trong dấu '' hoặc ""
    let age = 30 //Number -> Số (tất cả số thực)
    let height = 1.7 //Dấu . đại diện cho dấu phẩy trong toán học
    let gender = true //Boolean (true/false) -> Quy ước ở biến gender (true: nam, false: nữ)
    // let và var cho phép thay đổi giá trị

    // Hằng(const) ko thay đổi giá trị (constant)
    const PI = 3.14
    // PI = 3.16 -> Bắt lỗi TypeError: Hằng số ko cho phép thay đổi giá trị

    //Cách 1: Thông thường  (nhược điểm: có thể dài) --> Nối chuỗi bằng phép cộng
    // let result = 'Xin chào, Mình tên là Như Ý' + name
    // console.log(result)
     

    //Cách 2: Nâng cao (nhược điểm: logic viết code khó) -> Trực tiếp điền biến trong chuỗi (dấu huyền)
let result = `Xin chào. Mình tên là ${name}`

// xác định có hợp lệ chưa --> null
// xác định đã có giá trị chưa --> undefined

// hàm màu tím --> mở, đóng ngoặc
// màu xanh là biến
// Biết số lượng ký tự có trong chuỗi
console.log(result.length) //Kí tự cuối cùng luôn bằng số lượng chuỗi