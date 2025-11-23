const form=document.querySelector("form")


form.addEventListener("submit",(e)=>{
    e.preventDefault()
    const income=document.querySelector("#income")

const amount=parseInt(income.value)


const result=document.querySelector("h2")
let tax=0;

 if (amount <= 300000) {
    
        tax = 0;
    } 
    else if (amount <= 600000) {
        tax = (amount - 300000) * 0.05;
    } 
    else if (amount <= 900000) {
        tax = (300000 * 0.05) + (amount - 600000) * 0.10;
    } 
    else if (amount <= 1200000) {
        tax = (300000 * 0.05) + (300000 * 0.10) + (amount - 900000) * 0.15;
    } 
    else if (amount <= 1500000) {
        tax = (300000 * 0.05) + (300000 * 0.10) + (300000 * 0.15) + (amount - 1200000) * 0.20;
    } 
    else {
        tax = (300000 * 0.05) + (300000 * 0.10) + (300000 * 0.15) + (300000 * 0.20) + (amount - 1500000) * 0.30;
    }

result.textContent=`${tax}`
form.reset()
})
