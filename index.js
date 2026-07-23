//Create an array
const shoppingList = ["Milk", "Bread", "Eggs", "Greengrams", "Rice"]
console.log(shoppingList)

//TASK 1
//Display the Shopping list
// Use for...of loop to display items
function displayItems(){
    for(const item of shoppingList){
        console.log(item)
    }
}


//TASK 2
//Add a new item using push.   arrray.push()
function addItem(item){
    shoppingList.push(item)
    displayItems()
}


//TASK 3
//Remove an item using index and splice
function removeItem(item){
    const targetIndex = shoppingList.indexOf(item)  //capture index of item to be removed
    if(targetIndex >= 0){                      //condition
        shoppingList.splice(targetIndex, 1)  //array.splice(start , deleteCount)
    } else {
        console.log("Item not found")
    }
}


//TASK 4
// Search for an item using includes.  array.includes()
function searchItem(item){
    if (shoppingList.includes(item)){
        console.log(item + " exists")
    } else {
        console.log(item + " does not exist")
    }
}


//TASK 5
//Count the items
function countItems(array){
console.log(array.length)
}
//TASK 6
//Create priority list using slice   .  array.slice(start , end)
function priorityList(){
    const priority = shoppingList.slice(0,3)
    priority.forEach(item => { console.log(item)
    });
}


//TASK 7
//demonstrate your program
//Display initial list
console.log("Initial list")
displayItems()
//Add a new item
console.log("\n" + ("Add item"))
addItem("Corn" )

//Remove an item
console.log("\n" + "Remove an item")
removeItem("Greengrams")
displayItems()

//Search for an item that exists
console.log("\n" + "Search for an item ")
searchItem("Eggs")
//Search for one that doesn't exist
searchItem("Greengrams")


//count the items
console.log("\n" + "Count items")
countItems(shoppingList)

//Create and display priority list
console.log("\n" + "Priority list")
priorityList()