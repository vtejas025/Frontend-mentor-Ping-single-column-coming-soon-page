let input=document.querySelector('input');
let button=document.querySelector('button');
let email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
button.addEventListener('click',()=>{
    if(input.value.length===0){
        input.placeholder="Whoops! It looks like you forgot to add your email";
        input.style.border="1px solid hsl(354, 100%, 66%)";
    }
    else if(email.test(input.value)===false){
        input.value='';
        input.style.border="1px solid hsl(354, 100%, 66%)";
        input.placeholder="Please provide a valid email address";
    }
    else{
        alert(input.value +" will be notified soon");
        input.value='';
        input.placeholder="Your email address";
    }
});
input.addEventListener('click',()=>{
    input.placeholder="Your email address";
    input.style.border="1px solid hsl(223, 100%, 88%)";
})