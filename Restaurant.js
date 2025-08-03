const items = { main:["Butter Paneer Masala", "Veg Biryani"],
                dessert:["Gulab Jamun", 'Ice Cream'],
                beverage:["Cold Coffee", "Lemon Soda"]
            };

function loadItems(){
    const category = document.getElementById("category").value;
    const dishSelect = document.getElementById("dish").value;
    dishSelect.innerHTML = "<option value=''>-- Select Dish --</option>";

    if(items[category]){
        items[category].forEach(dish => {
            document.createElement("option");
            option.value = dish;
            dishSelect.appendChild(option);
        });
    }
}

function placeOrder(){
    const category = document.getElementById("category").value;
    const dish = document.getElementById("dish").value;
    const address = document.getElementById("addr").value.trim();

    if(!category || dish || addr)
    {
        alert("Please select category, dish, and enter address:")
        return;
    }

    const result = document.getElementById("result");
    result.style.display = "block";
    result.innerHTML = 'Order Confirmed!<br>Dishh: <b>${dish}</b><br>address: <b>${address}</b>';
}