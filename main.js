const target = document.getElementById("Listing");
const workflow = document.getElementById("Workflow"); 
let Array1 = [];

const Nikalo = async () => {
    try {
        const Response = await fetch("https://api.freeapi.app/api/v1/public/randomproducts");
        if (!Response.ok) {
            throw new Error("There is a problem fetching data through API");
        }
        const result = await Response.json();
        Array1 = result.data.data;
        
        renderList(); 
    } catch (error) {
        console.log("Error in fetching Api", error);
    }
}

const renderList = () => {
    const oldUl = workflow.querySelector("ul");
    if (oldUl) oldUl.remove();

    const ul = document.createElement("ul");
    ul.style.color = "white"; 
    
    Array1.forEach((product) => {
        const li = document.createElement("li");
        li.textContent = `${product.id} - ${product.title} (${product.category})`;
        
        ul.appendChild(li); 
    });
    
    workflow.appendChild(ul); 
}

target.addEventListener("click", () => {
    Nikalo();
});
