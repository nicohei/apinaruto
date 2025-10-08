document.getElementById("search").addEventListener("click", function(){
    let myData = document.getElementById("myInput").value.toLowerCase()
    const myAPI = "https://dattebayo-api.onrender.com/characters"
    fetch(myAPI)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            
            
            
            for (const element of data.characters) {
                let traits = element.uniqueTraits
                if (myData == element.name.toLowerCase()){
                    document.getElementById("image").src = (element.images[0])
                    document.getElementById("name").innerHTML = ("Name: "+element.name);
                    document.getElementById("birthdate").innerHTML = ("Birthdate: "+element.personal.birthdate);

                    console.log(traits);
                    
                    if (traits !== ""){
                        document.getElementById("uniqueTraits").innerHTML = ("Unique Traits: "+traits);
                    }
                    else{
                        document.getElementById("uniqueTraits").innerHTML = ("Unique Traits: None");
                    }
                }
                
            }
        })
})



let input = document.getElementById("myInput")

input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("search").click();
  }
});