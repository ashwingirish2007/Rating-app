const submitBtn = document.getElementById("submit");
const button = document.querySelectorAll(".choice");
const container = document.querySelector(".container");
let selectedValue = null;

button.forEach(btn => {
    btn.addEventListener("click", () =>
    {
        button.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedValue = btn.textContent;
    }
    )
})

function submit(){
    if(!selectedValue){
        alert("Please rate!");
    }
    else{
        container.innerHTML = "";

        let img = document.createElement("img");
        img.setAttribute("id", "final-img");
        img.src = "illustration-thank-you.svg";
        container.appendChild(img);

        let p = document.createElement("p");
        p.setAttribute("id","test");
        p.innerHTML = `You selected ${selectedValue} out of 5`;
        container.appendChild(p);
        console.log(`Selected rating is ${selectedValue}!`);

        let h4 = document.createElement("h4");
        h4.id = "h4";
        h4.innerHTML = "Thank you!";
        container.appendChild(h4);

        let tp = document.createElement("p");
        tp.setAttribute("class", "final");
        tp.innerHTML = "We appreciate you taking the time to give a rating. If you ever need more support, don't hesitate to get in touch!";
        container.appendChild(tp);
    }
}

