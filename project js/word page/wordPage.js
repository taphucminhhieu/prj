let words =[
    {word:"Cat" , meaning:"mèo" ,category:"con vật",action:""},
    {word:"Dog" , meaning:"chó" ,category:"con vật",action:""}
]
//nút action
let Edit = document.getElementById("btnEdit");
let Delete =document.getElementById("buttonDelete")

let currentIndex = -1;//index hiện đang ko có gì

if (!localStorage.getItem("listWord")) {
    localStorage.setItem("listWord", JSON.stringify(words));
}
let cardtbody = document.getElementById("tbody")
//in từ bằng render ra màn
let render =() => {
      cardtbody.innerHTML = "";
    words=JSON.parse(localStorage.getItem("listWord")) || words;

    words.forEach((el,index)=>{
        let creatTr =document.createElement("tr")
        creatTr.innerHTML=`
        <td>${el.word}</td>
        <td>${el.meaning}</td>
        <td>${el.category}</td>
        <td>${el.action}
        <button class="action-edit" onclick="handleEdit(${index})">EDIT</button>
        <button class="action-delete" onclick="handleDelete(${index})">DELETE</button>
        </td>
        `
        cardtbody.appendChild(creatTr)

    });
};
render();

//thêm từ vựng
//hiện trang cật nhập từ

let updatebutton =document.getElementById("btn-update")
updatebutton.addEventListener("click",function handleUpdate(){
    let data = JSON.parse(localStorage.getItem("listWord"));
    
    let updateForm = document.getElementById("update")
    let inputWord = document.getElementById("word")
    let inputMeaning = document.getElementById("meaning")
    let inputCategory = document.getElementById("category")
    
    let updateWords ={
        word: inputWord.value,
        meaning:inputMeaning.value,
        category:inputCategory.value,
    };
    data[currentIndex]=updateWords //dùng để check vị trí từ
    
    localStorage.setItem("listWord", JSON.stringify(data));

    render(); 
    updateForm.style.display="flex";
    
})
//nút x 
let btnout =document.getElementById("btnout")
btnout.addEventListener("click",()=>{
    let deleteWord = document.getElementById("update")
    deleteWord.style.display = "none"
}) 
//nút cancel 
let buttonCancelll =document.getElementById("btnCancel")
buttonCancelll.addEventListener("click",()=>{
    let outWord = document.getElementById("update")
    outWord.style.display="none"
})
//logic Update từ 
let btnUpdate = document.getElementById("btnUpdate")
let update = ()=>{
    btnUpdate.addEventListener("click",()=>{
    let data = JSON.parse(localStorage.getItem("listWord")) || words;

    

    let updateForm = document.getElementById("update")
    let inputWord = document.getElementById("word")
    let inputMeaning = document.getElementById("meaning")
    let inputCategory = document.getElementById("category")
    
    //từ mới
    let newWords = {
        word : inputWord.value,
        meaning : inputMeaning.value,
        category : inputCategory.value,
        action:"",
    }
        if(currentIndex === -1){
        // ADD
        data.push(newWords);
    }else{
        //tiếp tục cật nhập nếu dùng lại trang
        data[currentIndex] = newWords;
    }

    //xoá sau khi nhập xong
    inputWord.value="";
    inputMeaning.value="";
    inputCategory.value="";

    //ẩn
    let update = document.getElementById("update")
    update.style.display="none"
    //lưu
    localStorage.setItem("listWord", JSON.stringify(data)); 
    render();
    
    //reset index giúp cho popup chỉ dùng đc 1 lần sau khi sửa
    currentIndex = -1 
    })
}
update()




//EDIT
//hiện trang của nút EDIT

function handleEdit(index) {
    let data = JSON.parse(localStorage.getItem("listWord"));
    
    let editWord = document.getElementById("editWord");
    let inputWord = document.getElementById("edit-word");
    let inputMeaning = document.getElementById("edit-meaning");
    let inputCategory = document.getElementById("edit-category");
    

    inputWord.value = data[index].word;
    inputMeaning.value = data[index].meaning;
    inputCategory.value = data[index].category;
    
    //lấy địa chỉ
    currentIndex = index;

    editWord.style.display = "flex";
}
//nút X
let buttonEditX = document.getElementById("btnX")
buttonEditX.addEventListener("click",()=>{
    let deleteWord = document.getElementById("editWord")
    deleteWord.style.display="none"
})
//nút cancel 
let buttonEditCancell = document.getElementById("btnCancell")
buttonEditCancell.addEventListener("click",()=> {
    let outWord = document.getElementById("editWord")
    outWord.style.display="none"
})

//logic EDIT
let fixButton = ()=>{
    Edit.addEventListener("click",()=>{

    let inputWord = document.getElementById("edit-word");
    let inputMeaning = document.getElementById("edit-meaning");
    let inputCategory = document.getElementById("edit-category");

        words[currentIndex].word = inputWord.value
        words[currentIndex].meaning = inputMeaning.value
        words[currentIndex].category = inputCategory.value

        //sửa xong ẩn trang sửa
        let deleteWord = document.getElementById("editWord")
        deleteWord.style.display="none"
        //lưu local 
        localStorage.setItem("listWord",JSON.stringify(words));
        render();
        //reset index giúp cho popup chỉ dùng đc 1 lần sau khi sửa
        currentIndex = -1 
    })
}
fixButton();






//DELETE
//hiện trang delete và lưu vị trí của  nút

function handleDelete(index){
    currentIndex=index

    let deleteWord = document.getElementById("delete-Word")
    
    deleteWord.style.display = "flex";
}
//tạo nút out trang 2 nút do getElement chỉ lấy 1
//nút X
let buttonX = document.getElementById("buttonX")
buttonX.addEventListener("click",()=>{
    let deleteWord = document.getElementById("delete-Word")
    deleteWord.style.display="none"
})
//nút cancel 
let buttonCancell = document.getElementById("buttonCancell")
buttonCancell.addEventListener("click",()=> {
    let deleteWord = document.getElementById("delete-Word")
    deleteWord.style.display="none"
})
//buttonDelete
Delete.addEventListener("click",()=>{
    let data = JSON.parse(localStorage.getItem("listWord")) || [];
    
    //value
    if(currentIndex !== -1){
        data.splice(currentIndex,1)//xoá theo vị trí tên
    }
    //lưu local 
    localStorage.setItem("listWord",JSON.stringify(data));
    render();
    //ẩn pop
    let deleteWord = document.getElementById("delete-Word")
    deleteWord.style.display = "none"

    //reset index 
    currentIndex =-1
    
})
//in lại render
//in từ bằng render ra màn
let renderOfSearch =(listofsearch) => {
    cardtbody.innerHTML = "";
    let listOfSearch = listofsearch ||JSON.parse(localStorage.getItem("listWord")) || words;

    listOfSearch.forEach((el,index)=>{
        let creatTr =document.createElement("tr")
        creatTr.innerHTML=`
        <td>${el.word}</td>
        <td>${el.meaning}</td>
        <td>${el.category}</td>
        <td>${el.action}
        <button class="action-edit" onclick="handleEdit(${index})">EDIT</button>
        <button class="action-delete" onclick="handleDelete(${index})">DELETE</button>
        </td>
        `
        cardtbody.appendChild(creatTr)
    });
};
renderOfSearch();

//search:tìm kiếm từ vựng
let inputSearch =document.getElementById("Search")
inputSearch.addEventListener("input",()=>{
    //lấy dữ liệu hoa => thg  đầy đủ 
    let find = inputSearch.value.toLowerCase();
    
    //lấy dữ liêu
    let data = JSON.parse(localStorage.getItem("listWord")) || [];

    //dùng inclue nếu có là true ko false
    let findOut  = data.filter((el)=>{
       return el.word.toLowerCase().includes(find) || 
        el.meaning.toLowerCase().includes(find) ||
        el.category.toLowerCase().includes(find)
    })
    //hiển thị kết quả tìm kiếm
    if(find ===""){
        render()//gốc
    }else{
        renderOfSearch(findOut)//của search
    }
})

//searchs: tìm kiếm loại từ vựng theo môi Category từ thanh xếp loại
let inputSearchs = document.getElementById("SearchOfCategory")
//dùng thẻ onchange bởi khi thay đổi thẻ html là thựuc hiện sự kiện thẻ đó
inputSearchs.addEventListener("change",()=>{
    //lấy dữ liệu
    let data = JSON.parse(localStorage.getItem("listWord")) || [];

    //lấy value đc chọn
    let value = inputSearchs.value

    let findOut = data.filter((el)=>{
        return el.category === value
    })
    //hiển thị kết quả 
    if(find ===""){
        render()//gốc
    }else{
        renderOfSearch(findOut)//của search
    }
})
