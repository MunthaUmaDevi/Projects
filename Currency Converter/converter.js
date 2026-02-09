const base_url = "https://api.frankfurter.app/latest?amount=1&from=HUF&to=INR"

const dropdown = document.querySelectorAll(".select");
const button = document.querySelector(".button")



for(let select of dropdown){
    for(let code in countryList){
        let newOption = document.createElement("option");
        newOption.innerText= code;
        newOption.value = code;
        if(select.name === "from" && code === "INR"){
            newOption.selected = "selected";
        }if(select.name === "to" && code === "USD"){
            newOption.selected = "selected";
        }
        
        select.append(newOption)
    }
    select.addEventListener("change",(evt) =>{
        updateFlag(evt.target);
    })
}


const updateFlag = (element) =>{
    let code = element.value;
    let countryCode = countryList[code];
    
    let newSrc = `https://flagcdn.com/64x48/${countryCode.toLowerCase()}.png`;
    let img = element.parentElement.querySelector(".flag");
    img.src = newSrc;
};



button.addEventListener("click",async (evt)=>{
    evt.preventDefault();
    let ammount = document.querySelector(".input")
    let amtVal = ammount.value;
    if(amtVal === ""||amtVal<1){
        amtVal = 1;
        ammount.value = "1";
    }
    let fromCurr = document.getElementById("from").value;
  let toCurr = document.getElementById("to").value;
    const URL = `https://api.frankfurter.app/latest?amount=${amtVal}&from=${fromCurr}&to=${toCurr}`;
    
    try {
        const response = await fetch("https://api.frankfurter.app/currencies");
        const supported = await response.json();
        
        // check if both currencies are supported
        if (!supported[fromCurr] || !supported[toCurr]) {
            alert("Currency not supported by this API");
            return;
        }
    //     if(fromCurr === toCurr){
    //     rate = amtVal;
    // }else{
        const URL = `https://api.frankfurter.app/latest?amount=${amtVal}&from=${fromCurr}&to=${toCurr}`;
        const res = await fetch(URL);
        if (!res.ok) throw new Error("Unsupported currency or bad request");
        const data = await res.json();

        const rate = data.rates[toCurr];
    // }
        printMessage(amtVal, fromCurr, rate, toCurr);

    } catch (err) {
        console.error(err.message);
        alert("Error fetching currency data.");
    }   
});

const printMessage = (amtVal, fromCurr, rate, toCurr) => {
    const message = document.querySelector("#msg");
    if (!message) return;
    if(fromCurr === toCurr){
        rate = amtVal;
    }
    message.innerText = `${amtVal} ${fromCurr} = ${rate} ${toCurr}`;
    console.log(message);
};

async function getSupportedCurrencies() {
  const res = await fetch("https://api.frankfurter.app/currencies");
  const data = await res.json();
  console.log(data); // all supported currencies
  return data;
}

getSupportedCurrencies().then(currencies => {
  // example: list codes
  console.log(Object.keys(currencies)); 
});




