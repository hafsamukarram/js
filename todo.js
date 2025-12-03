const prompt=('prompt-sync')({signit:true});
let tasks=[];
function addTask(){
    let task=prompt("enter task you want to add:","-");
    if(task.trim()===""){
          console.log("task cannot be empty");
    }else{
        tasks.push(task);
        console.log("task added");
    }
}

function removeTask(){
    let task=prompt("enter task you want to remove:","-");
    if(task.trim===""){
        console.log("task cannot be empty");
    }else{
        tasks.splice(tasks.indexOf(task),1);
        console.log("task removed");
    }
}

function dispalyTask(){
    console.log("to-do-list")
    for(i=0;i<tasks.length;i++){
        console.log(tasks[i]);
    }
}

function clearTask(){
    tasks=[];
    console.log("task is cleared");
}

console.log("choose an option\n");
console.log("1.add task\n");
console.log("2.remove task\n");
console.log("3.display task\n");
console.log("4.clear task\n");
console.log("5.exit\n");
do{
    let choice=prompt("enter your choice:","-");
    switch(choice){
        case '1':
            addTask();
            break;
        case '2':
            removeTask();
            break;
        case '3':
            dispalyTask();
            break;
        case '4':
            clearTask();
            break;
        case '5':
            console.log("exiting!");
            break;
        default: console.log("invalid choice");

    }
}while(choice!=5);

 