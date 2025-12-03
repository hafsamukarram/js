
let a=prompt("enter a:","-");
let b=prompt("enter b:","-");
let temp;
temp=a;
a=b;
b=temp;
console.log(a);
console.log(b);


function area(int a,int b){
    return parseInt(a)*parseInt(b);
}
let length=prompt("enter length:","-");
let width=prompt("enter width:","-");
console.log("the area of rectangle is:",area(length,width));


let marks=prompt("enter your marks:","-");
if(marks>=90){
    console.log("grade:'A'");
}else if(marks<90&&marks>=80){
    console.log("grade:'B'");
}else if(marks<80&&marks>=70){
    console.log("grade:'C'");
}else{
    console.log("fail");
}


let i=10;
while(i>=0){
    if(i===0){
        console.log("blast off!");
    }else{
        console.log(i);
    }
    i--;
}



let balance=0;
let pin=25;

function addAmount(amount){
    balance=balance+amount;
    console.log("The new balance is",balance);
}
function withdraw(amount){
    if(amount>balance){
        console.log("insufficient balance");
    }else{
        balance=balance-amount;
        console.log("the remaining balance is",balance);
    }
}
function checkBalance(){
    console.log("the balance is",balance);
}

let userpin=Number(prompt("enter your pin:","-"));
if(userpin===pin){
    let choice;
    do{
        console.log("select one:\n1.add amount\n2.withdraw amount\n3.check balance\n4.exit\n");
        choice=prompt("enter your choice:","-");
        switch(choice){
            case '1':
                let amount=Number(prompt("enter amount:","-"));
                addAmount(amount);
                break;
            case '2':
                let amount1=Number(prompt("enter amount to withdraw:","-"));
                withdraw(amount1);
                break;
            case '3':
                checkBalance();
                break;
            case '4':
                console.log("Exiting thank you!");
                break;            
        }
    }while(choice!=='4');
}else{
    console.log("wrong pin");
}



let cart=[];
let total=0;

function addItem(){
    let name=prompt("enter name of product:","-");
    let price=Number(prompt("enter price:","-"));
    cart.push({name:name,price:price});
}
function displayCart(){
    for(i=0;i<cart.length;i++){
        console.log(cart[i]);
    }
}
function totalBill(){
    for(i=0;i<cart.length;i++){
        total=total+cart[i].price;
    }
    console.log("the total bill is",total);
}
function discount(){
    let Total=total-total*0.15;
    console.log("amount after discount:",Total);
}


let option;
do{
    console.log("select one\n1.billing\n2.exit");
    option=prompt("enter your option:","-");
    let choice;
    do{
        console.log("select one\n1.add items\n2.display items\n3.total bill\n4.bill after discount\n5.exit");
        choice=promp("enter choice:","-");
        switch(choice){
            case '1':
                addItem();
                break;
                
            case '2':
                displayCart();
                break;
            case '3':
                totalBill();
                break;
            case '4':
                discount();
                break;
            case '5':
                console.log("exiting thank you!");
                break;                
        }

    }while(choice!=='5');

}while(option!=='2');