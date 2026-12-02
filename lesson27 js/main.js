function showMessage(){
    alert("This is a function!");
}

showMessage();

function sum(number1, number2){
    return number1 + number2;
}

console.log(sum(25,5))

function toCelsius(f){
    return (5/9) * (f-32)
}

console.log("54 farenheit is equal to"+toCelsius(54)" celsius")

var result =toCelsius(54)

console.log("54 farenheit is equal to"+result" celsius")   

function toSeconds(minutes){
    return minutes * 60;
}

console.log(toSeconds(60))

function triangleArea(baselength, height){
    return 0.5 *baselength * height
}
console.log(trianglearea(5,7))

var car={
    name="BMW",
    color="Red",
    year=2023,
    kilometers=0,
    startEngine: Function(){
        alert("vrooom")
    },
    get getKilometers(){
        return this.kilometers
    },
    set setKilometers(km){
        this.kilometers = km;
    }
};