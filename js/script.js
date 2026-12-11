const $lentPlaced = document.getElementById("button1")
const $lentName = document.getElementById("button2")
const $itemName = document.getElementById("button3")
const $filter1 = document.getElementById("filter1")
const $filter2 = document.getElementById("filter2")
const $filter3 = document.getElementById("filter3")
const $filterShow1 = document.getElementById("show1")
const $filterShow2 = document.getElementById("show2")
const $filterShow3 = document.getElementById("show3")
const $submit = document.getElementById("button4")
const $itemList = document.getElementById("item-list")
const $resetButton = document.getElementById("remove-all")
const $confirmResetButton = document.getElementById("confirm-remove")
const $confirmItemAdd = document.getElementById("c-item-add")
const $confirmItemRemove = document.getElementById("c-item-remove")
const $confirmListReset = document.getElementById("c-list-reset")
const $confirmError = document.getElementById("c-error")
let $thingNum = 0
let idNum = 0
const $thing = [{
    id: 0,
    name: "Kitsu",
    item: "Bat",
    lent: "Lent to someone",
    away: true
}]
const $items = []
let $back = document.querySelectorAll(".mark-as-back")
let $lentCount = true
let $remove = document.querySelectorAll(".remove")

$lentPlaced.addEventListener("click", lent)
function lent(){
    if($lentCount == true){
        $lentPlaced.textContent = "Placed somewhere"
        $lentCount = false
        $thing.at($thingNum).lent = "Placed somewhere"
    }
    else{
        $lentPlaced.textContent = "Lent to someone"
        $lentCount = true
        $thing.at($thingNum).lent = "Lent to someone"
    }
}

$filter1.addEventListener("click", filter1)
function filter1(){
    $filter1.classList.add("selected")
    $filter2.classList.remove("selected")
    $filter3.classList.remove("selected")
    $filterShow1.classList.remove("hide")
    $filterShow2.classList.add("hide")
    $filterShow3.classList.add("hide")
}
$filter2.addEventListener("click", filter2)
function filter2(){
    $filter1.classList.remove("selected")
    $filter2.classList.add("selected")
    $filter3.classList.remove("selected")
    $filterShow1.classList.add("hide")
    $filterShow2.classList.remove("hide")
    $filterShow3.classList.add("hide")
}
$filter3.addEventListener("click", filter3)
function filter3(){
    $filter1.classList.remove("selected")
    $filter2.classList.remove("selected")
    $filter3.classList.add("selected")
    $filterShow1.classList.add("hide")
    $filterShow2.classList.add("hide")
    $filterShow3.classList.remove("hide")
}

$submit.addEventListener("click", addItem)
function addItem(){
    $thing.push({
        id: idNum,
        name: $thing.at($thingNum).name = $lentName.value,
        item: $thing.at($thingNum).item = $itemName.value,
        lent: $thing.at($thingNum).lent,
        away: $thing.at($thingNum).away
    })
    $items.push(`<li id="${idNum}" class="item">
                    <div class="item-lent">${$thing.at($thingNum).lent}</div>
                    <div class="person-name">${$thing.at($thingNum).name}</div>
                    <div class="item-name">${$thing.at($thingNum).item}</div>
                    <button class="mark-as-back input-item">Mark as back</button>
                    <button class="remove input-item">Remove</button>
                </li>`)
    $itemList.innerHTML = ($items.join(""))
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<$thing.length-1; i++){
        if($thing.at(i).away == false){
            awayFind[i].classList.add("back")
        }
        $thing.at(idNum).away = true
    }
    $back = document.querySelectorAll(".mark-as-back")
    $remove = document.querySelectorAll(".remove")
    console.log($remove)
    markAsBackClick()
    remove()
    idNum++
    $lentName.value = ""
    $itemName.value = ""
    $confirmItemAdd.classList.remove("hide")
    $confirmItemRemove.classList.add("hide")
    $confirmListReset.classList.add("hide")
    $confirmError.classList.add("hide")
}

function test2(){
    console.log($thing.at(0))
    console.log($thing.at(2))
    console.log($thing.at(5))
}

function markAsBackClick(){
    $back.forEach((button, index) => {
        button.addEventListener('click', () => {
            button.parentElement.classList.toggle("back")
            if($thing.at(index).away == false){
                $thing.at(index).away = true
            }
            else if($thing.at(index).away == true){
                $thing.at(index).away = false
            }
        })
    })
}

$resetButton.addEventListener("click", makeSure)
function makeSure(){
    $confirmResetButton.classList.toggle("hide")
    $confirmResetButton.addEventListener("click", reset)
}

function reset(){
    $confirmResetButton.classList.toggle("hide")
    $thing.length = 1
    $items.length = 0
    $itemList.innerHTML = ($items.join(""))
    filter1()
    $lentCount = false
    lent()
    $lentName.value = ""
    $itemName.value = ""
    idNum = 0
    $thing.at(0).away = true
    $confirmItemAdd.classList.add("hide")
    $confirmItemRemove.classList.add("hide")
    $confirmListReset.classList.remove("hide")
    $confirmError.classList.add("hide")
}

function remove(){
    console.log($thing)
    $remove.forEach((button, index) => {
        button.addEventListener('click', () => {
            $thing.splice(index, 1)
            $items.splice(index, 1)
            console.log($thing)
        })
    })
}