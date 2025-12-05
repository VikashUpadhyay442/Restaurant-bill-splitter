
const bill=document.getElementById("bill");
const people=document.getElementById("people");
const custom=document.getElementById("custom");
const totalTip=document.getElementById("total-tip");
const totalBill=document.getElementById("total-bill");
const result=document.getElementById("result");
const form=document.getElementById("calculator-form")
const customBox=document.getElementById("custom-box")

function calculate(){
    const billAmount=parseFloat(bill.value);
    const peopleAmount=parseInt(people.value);
    const tipValue=tipCalculator()
    const tip=tipValue*billAmount;
    if(isNaN(billAmount)||isNaN(peopleAmount)||billAmount<0||peopleAmount<=0||tipValue>1){
        reset();
        return;
    }
    const finalBill=billAmount+tip;
    const perPerson=finalBill/peopleAmount;
    totalTip.textContent=`₹${tip.toFixed(2)}`;
    totalBill.textContent=`₹${finalBill.toFixed(2)}`;
    result.textContent=`₹${perPerson.toFixed(2)}`;
}

function reset(){
    totalTip.textContent="₹0.00";
    totalBill.textContent="₹0.00";
    result.textContent="₹0.00";
}

function tipCalculator(){
    let tipValue=0
    const tip= document.querySelector("input[name='tip']:checked");
    if (!tip){
        return 0;
    }
    if (tip.value=="custom"){
        tipValue=parseFloat(custom.value/100);
    }
    else{
        tipValue=parseFloat(tip.value);
        custom.value="";
    }

    return isNaN(tipValue)?0:tipValue;
}

reset();

form.addEventListener("reset", (event) => {
    reset()
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate()
});

form.addEventListener("input", (event) => {
    calculate();
});

form.addEventListener("change", (event)=>{
    if (event.target.name === "tip") {
        if (event.target.value === "custom") {
            customBox.classList.remove("max-h-0", "opacity-0","invisible");
            customBox.classList.add("max-h-40", "opacity-100"); // A height large enough to contain the content
        } else {
            customBox.classList.remove("max-h-40","opacity-100");
            customBox.classList.add("max-h-0", "opacity-0","invisible");
        }
    }
});