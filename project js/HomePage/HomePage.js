let user =JSON.parse(localStorage.getItem("list")) || [];

let logOut =document.getElementById(`btn_logout`)

let newLocal = JSON.parse(localStorage.getItem("userNew"))

logOut.addEventListener("click",()=> {
    if(!newLocal){
        alert(`chưa có tài khoản.Vui lòng đăng nhập`)
        window.location.href ="../login/login.html";
    }else{
       let check = confirm(`bạn có muốn đăng xuất không?`)
        if(check){
            localStorage.removeItem("userNew")//xoá thẻ người dùng đăng nhập 
            alert("Đăng xuất thành công ")
            window.location.href ="../login/login.html";
        }
    }
    
})
