let user =JSON.parse(localStorage.getItem("list")) || []



let FirstNameInput = document.getElementById("FirstName")
let LastNameInput = document.getElementById("LastName")
let Email = document.getElementById("Email")
let Password = document.getElementById("Password")
let ConfirmPassword =document.getElementById("ConfirmPassword")

let FirstNameError = document.getElementById("FirstNameError")
let LastNameError = document.getElementById("LastNameError")
let EmailError = document.getElementById("EmailError")
let PasswordError =document.getElementById("PasswordError")
let ConfirmPasswordError = document.getElementById("ConfirmPasswordError")

//lưu dữ liệu mà người dùng nhập vào local
let buttonAdd = document.getElementById("register");
buttonAdd.addEventListener("click",() => {
    //value
    if(FirstNameInput.value.trim() ==="" && LastNameInput.value.trim() ==""  && Email.value.trim()=="" && Password.value.trim()=="" &&ConfirmPassword.value.trim()=="" ){
        FirstNameInput.innerHTML=`Vui lòng nhập tên vào ô trống`;
        LastNameInput.innerHTML=`Vui lòng nhập đủ tên sau`;
        Email.innerHTML=`Vui lòng nhập email vào ô trống`;
        Password.innerHTML=`Vui lòng nhập mật khẩu vào ô trống`;
        ConfirmPassword.innerHTML=`Vui lòng nhâp lại mật khẩu`;
        
    }

    //check từng mảng 1


    
    //không để trống tên
    if(FirstNameInput.value.trim() ===""){
        FirstNameError.innerHTML=`không được để trống tên`
        return
    }

    if(LastNameInput.value.trim() =="" ){
        LastNameError.innerHTML = `Không được để trống tên`
        return
    }
    //đúng định dạng email
    //dùng includes() để check xem mọt chuỗi có chứa đoạn ký tự đó ko(trả về true nếu chứa)
    //định dạng : abc@gmail.com
    if(!Email.value.includes("@")){//nếu như trong email ng dùng nhập ko có @ thì thực hiện
        EmailError.innerHTML=`Thiếu dấu @`
        return
    }else{
        //tách email 
        let part = Email.value.split("@");
        if(part.length !== 2){//kiểm tra mặc định chỉ đc 1 dấu @
            EmailError.innerHTML=`Chỉ cần 1 dấu @`
            return
        }else{ // kiểm tra đoạn trước @
            if(part[0] === ""){
                EmailError.innerHTML=`thiếu tên trước @. sai định dạng email`
                return
            }else if(part[1] ===""){
                EmailError.innerHTML=`thiếu đoạn đằng sau @. sai định dạng email`
                return
            }
        }
    }
    //check id trùng
    //đặt biến boolean
    //dùng forEach và dùng mảng gốc user.email nếu trong đó đã có sẵn email đó r sẽ thông báo rằng email tồn tại ko thể tiếp tục
    let emailAlreadyExists = false //đặt biến thành bolean
    user.forEach((el) =>{
        if(el.Email === Email.value){
            emailAlreadyExists =true;
        }
    });
    if(emailAlreadyExists ===true){
        EmailError.innerHTML=`email đã tồn tại.Vui lòng nhập lại`
        return;
    }
    //check tối thiểu 8 kí tự 
    //check.lenght đủ 8 là ôk
    if(Password.value.length < 8){
        PasswordError.innerHTML=`Password phải đạt đủ 8 kí tự`
        return;
    }
    //check ítnất là có kí tự hoa ,thường ,số\
    //dùng for of để lấy các kí tự đó ra bằng cách duyệt 1lần các phần tử đó
    //dùng if để check từng điều kiện 1
    let lower = false
    let upper = false
    let number = false
    for (const word of Password.value) {
        if(word >="a" && word<="z"){
            lower = true
        };
        if(word >="A" && word <= "Z"){
            upper = true
        };
        if(word >='0' && word <="9"){
            number = true
        }
    }
    if(!lower){
        PasswordError.innerHTML=`mật khẩu phải có ít 1 chữ viết thường `
            return;
    }
    if(!upper){
        PasswordError.innerHTML=`Phải có ít nhất 1 chũ viết hoa`
        return
    }
    if(!number){
        PasswordError.innerHTML=`mật khẩu phải có ít nhất 1 số`
        return;
    }
    //check password phải trùng 
    //lệnh if
    if(Password.value !== ConfirmPassword.value){
        ConfirmPassword.innerHTML=`Mật khẩu không trùng vui lòng nhập lại `
        return;
    }




    let newUser = {
        id: Date.now(),
        name: FirstNameInput.value,
        lastName: LastNameInput.value,
        Email: Email.value,
        Password:Password.value,
        ConfirmPassword:ConfirmPassword.value,
    };


    user.push(newUser)
    //rỗng 
    FirstNameInput.value=""
    LastNameInput.value=""
    Email.value=""
    Password.value=""
    ConfirmPassword.value=""
    //lưu local
    localStorage.setItem("list",JSON.stringify(user));
    alert(`Đăng ký thành công`)
    window.location.href ="../login/login.html";// điều hướng sang file login trang login.html
})
