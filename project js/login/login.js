let user =JSON.parse(localStorage.getItem("list")) || [];

let emailInupt = document.getElementById("email")
let PasswordInput =document.getElementById("Password")

let EmailError = document.getElementById("EmailError")
let PasswordError =document.getElementById("PasswordError")


let buttonLogin = document.getElementById(`login`)
buttonLogin.addEventListener("click",()=>{
    //validate
    //email không đc để trống
    if(emailInupt.value ===""){
        EmailError.innerHTML=`email ko đc để trống`
        return;
    }

    //password ko đc để trống 
    if(PasswordInput.value ===""){
        PasswordError.innerHTML=`Mật khẩu không đc để trống`
        return
    }

    //check sai email
    let newUser = null; //0 có gì

    for (let i = 0; i < user.length; i++) {//lọc qua từng email 1
    if (user[i].Email === emailInupt.value) {
        newUser = user[i];
    }
}

    //check email
    if(!newUser){
        EmailError.innerHTML=`Sai email hoặc chưa có `
        return;
    }else if(newUser.Password !== PasswordInput.value){
        PasswordError.innerHTML=`Sai mật khẩu`
        return
    }else{
    //email mk đúng đủ đk 
    alert(`Đăng nhập thành công`)
    localStorage.setItem("userNew",JSON.stringify(newUser));
    window.location.href ="../HomePage/HomePage.html" 
    }
})
