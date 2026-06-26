function showMessage(){
    alert("Thank you for choosing Food Paradise!");
}

let buttons = document.querySelectorAll(".food-card button");

buttons.forEach(function(btn){

    btn.addEventListener("click", function(){

        alert("Item added successfully!");

    });

});