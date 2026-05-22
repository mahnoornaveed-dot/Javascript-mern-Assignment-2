

// Shopping Cart
function addToCart() {

    let name = document.getElementById("productName").value;
    let qty = Number(document.getElementById("productqty").value);

    let price;   // bahar declare karo

    if (name == "Watch") {
        price = 3000;
    } else if (name == "Shoes") {
        price = 4000;
    } else if (name == "Cap") {
        price = 250;
    } else if (name == "Bread") {
        price = 150;
    } else {
        alert("Available Products are : \n1: Watch\n2: Shoes\n3: Cap\n4: Bread\n-Please Buy Above Product-");
        return;
    }

    let totalpri = price * qty;
    let tax = totalpri * 15 / 100;
    let delivery = 200;
    let final = tax + totalpri + delivery;

    alert(
        "----Receipt----" +
        "\nProduct Name : " + name +
        "\nProduct Quantity : " + qty +
        "\nProduct Price : " + price +
        "\nSubtotal : " + totalpri +
        "\nTax (15%) : " + tax +
        "\nDelivery : " + delivery +
        "\n---------------" +
        "\nTotal Bill : " + final
    );
}
// Student Result
function checkResult(){
    let sname = document.getElementById("studentName").value;

    let eng = parseFloat(document.getElementById("eng").value);
    let urdu = parseFloat(document.getElementById("urd").value);
    let math = parseFloat(document.getElementById("math").value);

    let obt = eng+urdu+math;
    let total = 300
    let per = obt*100/total

    if(per >= 90){
        grade = "A+"
    }else if(per >= 80){
        grade = "A"
    }else if(per >= 70){
        grade = "B+"
    }else if(per >= 60){
        grade = "B"
    }else if(per >= 50){
        grade = "C"
    }else if(per >= 40){
        grade = "D"
    }else {
        grade = "Fail"
    }

    alert(
        "Student Name: "+ sname + 
        "\n English Marks: "+ eng +
        "\n Urdu Marks: "+ urdu +
        "\n Maths Marks: "+ math +
        "\n Obtained marks:"+ obt +
        "\n Total Marks: "+ total +
        "\n percentage: "+ per.toFixed(2)+"%"+
        "\n grade: "+ grade
    )

}
// City Search
let cities = ["Karachi","Lahore","Multan","Islamabad"] 

function searchCity(){
    let city = document.getElementById("cityInput").value;

    if(cities.includes(city)){
        alert("City Found")
    }else{
        alert("City not found")
    }
}

//Array operation
let items = ["Apple","Mango","Banana"];

function showArray(){
    document.getElementById("arrayOutput").innerText = items
}
function addItem(){
    items.push("Orange","Grapes")

    document.getElementById("arrayOutput").innerText = items
}
function removeItem(){
    items.pop("Orange")

    document.getElementById("arrayOutput").innerText = items
}

// Product Found Index Number
let product = ["Laptop","Mobile","Camera","Mouse"]

function findProduct(){
    let search = document.getElementById("searchProduct").value

    let index = product.indexOf(search);

    if(index !== -1){
        document.getElementById("productResult").innerText  = search + " Found at index : " + index
    }else{
           document.getElementById("productResult").innerText  = "Product not found"
    }

}