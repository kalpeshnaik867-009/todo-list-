let inputText=document.querySelector("#input")
let cancle=document.querySelector(".cancle")
let text=document.querySelector("#text")
let checkButton=document.querySelector("#check")


let counter=0
let isEditing=false
let selectedId=""
 
function clickAdd(){
    console.log(isEditing)

if(isEditing==true){
let replace=document.querySelector(selectedId)
replace.textContent=inputText.value
inputText.value=""
isEditing=false

}
else{

   if(inputText.value===""){
    alert("write something")
   }
   else{
    let li=document.createElement("li")
    
    counter++
    const liId="do"+counter
    li.id=liId
    li.className="inputfild"
  text.appendChild(li)
  let workText=document.createElement("div")
    workText.id=liId+"-textWork"
    workText.innerHTML=inputText.value
    li.appendChild(workText)  
     let span=document.createElement("button");
    span.innerHTML="🗑️"
    span.id="cancle"
    console.log()
   
    span.onclick= function(){
        return clean(liId)
    }
    let but=document.createElement("div")
    but.id="clear-button"
    let done=document.createElement("button")
    done.innerHTML="✔️"
    done.id="done"
    done.onclick=function(){
        console.log("svsv")
        return doneWork(liId)
    }

   let edit=document.createElement("button")
    edit.id="edit"
    edit.innerHTML="✏️"
    edit.onclick=function(){
        return editWork(liId+"-textWork")
    }
    li.appendChild(but)
    but.appendChild(edit)
   but.appendChild(done)
   but.appendChild(span)
    
    
    
    
   }
   inputText.value=""
   saveData()
   console.log(text.children)
}}
  

function clean(counter){
    
     
    let child = document.querySelector("#"+counter)
    console.log(child)
   
     text.removeChild(child);
     saveData()
}
function doneWork(t){
    let complete=document.querySelector("#"+t)
    console.log(checkIfThere(complete.classList,"completed"))
   
    if(checkIfThere(complete.classList,"completed")==false){
        
        let complete=document.querySelector("#"+t)
        complete.classList.add("completed")
       
    }
else{
 complete.classList.remove("completed")
// console.log(complete.classList)
}
saveData()
}


let array1=[10,20,30,40,50]
let sort=array1.includes(60)


function checkIfThere(arr,val){
    //code
    for(let i=0 ; i<arr.length ;i++){
        if(arr[i]==val){
            return true
            
        }
  
        
    }
    return false

}

console.log(checkIfThere(array1,23)) //false
console.log(checkIfThere(array1,20)) //true
console.log(checkIfThere(array1,50)) //false

let array3=['cat','dog','donky','og']
console.log(checkIfThere(array3,"CAT"))

console.log(add([2, 3])); // 5

function add(a,b){
    return a + b
}

console.log(sayHello("Ashu")); // Hello Ashu!
function sayHello(ar){
    return "hello"+" "+ ar
}
function editWork(change){
    isEditing=true
     let editing=document.querySelector("#"+change)
      inputText.value=editing.textContent
   selectedId="#"+change
    console.log(isEditing)
    saveData()
    
    
}

 function saveData(){
    localStorage.setItem("Data",text.textContent)
 }
 function showTask(){
    text.innerHTML=localStorage.getItem("data")
 }
showTask()