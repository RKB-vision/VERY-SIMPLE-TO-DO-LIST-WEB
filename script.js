    let cond=document.querySelector("#submit")
    let input=document.querySelector("input")

    let task=JSON.parse(localStorage.getItem("history"))||[]
    let tasks=document.querySelector("#tasks")


    cond.addEventListener("click",function(){
        if(input.value!==""){
        task.push(input.value)
        input.value=""; 
        renderTasks();
        }
    })

    function renderTasks(){
    let clutter=""
        task.forEach(function(value,index){
            clutter+=`
            <li>${value}
            <button class="delete-btn" id="${index}">REMOVE</button></li>`
        })
        tasks.innerHTML=clutter;
        localStorage.setItem("history",JSON.stringify(task))

    }


    tasks.addEventListener("click",function(details){
        if(details.target.classList.contains("delete-btn")){
            let id=details.target.id;
            task.splice(id,1)
            renderTasks();
        }
    })

        renderTasks();
