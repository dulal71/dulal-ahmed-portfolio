
const text='Web Developer';
let index=0;
const typing=()=>{
    if(index < text.length){
         document.getElementById("typing")
    .innerHTML+=text.charAt(index)
    index++;
        setTimeout(typing,150);
    }
   
}
typing();


const autoCount=()=>{
   const counters = document.querySelectorAll('.counter')
   console.log(counters); 
   counters.forEach(counter =>{
    const updateCount =()=>{
        const target = Number(counter.getAttribute('data-target'))
        const count = Number(counter.innerText)
        const increment = target/100;
    if(count<target){
        counter.innerText=Math.ceil(count + increment)
        setTimeout(updateCount,100)
    }else{
        counter.innerText=target;
    }
    }
    updateCount();
   })
}
autoCount();


