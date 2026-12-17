function eReset(){
    localStorage.removeItem($storageKey)
}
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
const $saveError = document.getElementById("s-error")
const $confirmListLoad = document.getElementById("c-list-load")
const $loadError = document.getElementById("l-error")
let selectedFilter = 1
let $totalBack = 0
let $passed = false
let $thingNum = 0
let $idNum = 0
let $thing = [{
    id: 0,
    name: "Kitsu",
    item: "Bat",
    lent: "Lent to someone",
    away: true
}]
let $items = []
let $back = document.querySelectorAll(".mark-as-back")
let $lentCount = true
let $remove = document.querySelectorAll(".remove")
let sumDisapear = []
let $acceptSave = true

$lentPlaced.addEventListener("click", lent)
function lent(){
    if($lentCount == true){
        $lentPlaced.textContent = "Placed somewhere"
        $lentCount = false
        $thing.at($thingNum).lent = "Placed somewhere"
        $lentPlaced.classList.add("font-smaller")
    }
    else{
        $lentPlaced.textContent = "Lent to someone"
        $lentCount = true
        $thing.at($thingNum).lent = "Lent to someone"
        $lentPlaced.classList.remove("font-smaller")
    }
}

function filterUnHide(){
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<$thing.length-1; i++){
        if(awayFind[i].classList.contains("disapear") == false){
            awayFind[i].classList.remove("hide")
        }
    }
}

$filter1.addEventListener("click", filter1)
function filter1(){
    selectedFilter = 1
    $filter1.classList.add("selected")
    $filter2.classList.remove("selected")
    $filter3.classList.remove("selected")
    $filterShow1.classList.remove("hide")
    $filterShow2.classList.add("hide")
    $filterShow3.classList.add("hide")
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<$thing.length-1; i++){
        if(awayFind[i].classList.contains("disapear") == false){
            awayFind[i].classList.remove("hide")
        }
    }
}
$filter2.addEventListener("click", filter2)
function filter2(){
    selectedFilter = 2
    $filter1.classList.remove("selected")
    $filter2.classList.add("selected")
    $filter3.classList.remove("selected")
    $filterShow1.classList.add("hide")
    $filterShow2.classList.remove("hide")
    $filterShow3.classList.add("hide")
    $totalBack = -1
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<$thing.length-1; i++){
        if(awayFind[i].classList.contains("disapear") == false){
            if(!awayFind[i].classList.contains("back")){
                $totalBack++
                awayFind[i].classList.remove("hide")
            }
            if(awayFind[i].classList.contains("back") == true){
                awayFind[i].classList.add("hide")
            }
        }
    }
    if($totalBack == 1){
        $filterShow2.textContent = "1 item away right now"
    }
    else if($totalBack > 1){
        $filterShow2.textContent = ($totalBack + " items away right now")
    }
    else{
        $filterShow2.textContent = "Nothing away right now"
    }
}
$filter3.addEventListener("click", filter3)
function filter3(){
    selectedFilter = 3
    $filter1.classList.remove("selected")
    $filter2.classList.remove("selected")
    $filter3.classList.add("selected")
    $filterShow1.classList.add("hide")
    $filterShow2.classList.add("hide")
    $filterShow3.classList.remove("hide")
    $totalBack = 0
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<$thing.length-1; i++){
        if(awayFind[i].classList.contains("disapear") == false){
            if(awayFind[i].classList.contains("back") == true){
                $totalBack++
                awayFind[i].classList.remove("hide")
            }
            if(!awayFind[i].classList.contains("back")){
                awayFind[i].classList.add("hide")
            }
        }
    }
    if($totalBack == 1){
        $filterShow3.textContent = "1 item has come back"
    }
    else if($totalBack > 1){
        $filterShow3.textContent = ($totalBack + " items have come back")
    }
    else{
        $filterShow3.textContent = "No items have come back yet"
    }
}

let $hideRan = false
let $ran = false
let interval = 0
let firstRemove = 2
let secondRemove = 3

$submit.addEventListener("click", addItem)
function addItem(){
    $acceptSave = false
    $thing.push({
        id: $idNum,
        name: $thing.at($thingNum).name = $lentName.value,
        item: $thing.at($thingNum).item = $itemName.value,
        lent: $thing.at($thingNum).lent,
        away: $thing.at($thingNum).away
    })
    htmlAdd()
    saveAway()
    $itemList.children[0].style.display = 'none'
    if($hideRan == false){
        $hideRan = true
        $idNum++
        addItem()
    }
    if($ran == false){
        $ran = true
        $idNum--
    }
    $back = document.querySelectorAll(".mark-as-back")
    $remove = document.querySelectorAll(".remove")
    markAsBackClick()
    remove()
    $idNum++
    $lentName.value = ""
    $itemName.value = ""
    $confirmItemAdd.classList.remove("hide")
    $confirmItemRemove.classList.add("hide")
    $confirmListReset.classList.add("hide")
    $confirmError.classList.add("hide")
    $saveError.classList.add("hide")
    $confirmListLoad.classList.add("hide")
    $loadError.classList.add("hide")
    // save()--------------------------------------------------------------------------part of the save feature
}

function saveAway(){
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<$thing.length-1; i++){
        if(awayFind[i].classList.contains("disapear") == false){
            if($thing.at(i).away == false){
                awayFind[i].classList.add("back")
                let $markBackButton = awayFind[i].children[3]
                $markBackButton.classList.add("font-smaller")
                $markBackButton.textContent = "Mark as away"
            }
        }
    }
    if(selectedFilter == 1){
        filter1()
    }
    if(selectedFilter == 2){
        filterUnHide()
        filter2()
    }
    if(selectedFilter == 3){
        filterUnHide()
        filter3()
    }
    if($acceptSave == true){
        preSave()
    }
}

function htmlAdd(){
    $items.push(`<li id="${$idNum}" class="item">
                    <div class="item-lent">${$thing.at($thingNum).lent}</div>
                    <div class="person-name">${$thing.at($thingNum).name}</div>
                    <div class="item-name">${$thing.at($thingNum).item}</div>
                    <button class="mark-as-back input-item">Mark as back</button>
                    <button class="remove input-item">Remove</button>
                </li>`)
    removeAt()
    $itemList.innerHTML = ($items.join(""))
    for(z=0; z<$items.length; z++){
        for(i=0; i<=sumDisapear.length; i++){
            if($itemList.children[z].id == sumDisapear.at(i)){
                $itemList.children[z].classList.add("hide")
                $itemList.children[z].classList.add("disapear")
            }
        }
    }
}

function removeAt(){
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<awayFind.length; i++){
        if(awayFind[i].classList.contains("disapear") == true)
            sumDisapear.push(i)
    }
}

function markAsBackClick(){
    $back.forEach((button, index) => {
        button.addEventListener('click', () => {
            if(button.parentElement.classList.contains("disapear") == false){
                button.parentElement.classList.toggle("back")
                if($thing.at(index).away == false){
                    $thing.at(index).away = true
                    button.textContent = "Mark as back"
                    button.classList.remove("font-smaller")
                }
                else if($thing.at(index).away == true){
                    $thing.at(index).away = false
                    button.textContent = "Mark as away"
                    button.classList.add("font-smaller")
                }
                if(selectedFilter == 1){
                    filter1()
                }
                if(selectedFilter == 2){
                    filter2()
                }
                if(selectedFilter == 3){
                    filter3()
                }
            }
            if($acceptSave == true){
                preSave()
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
    $idNum = 0
    $thing.at(0).away = true
    $confirmItemAdd.classList.add("hide")
    $confirmItemRemove.classList.add("hide")
    $confirmListReset.classList.remove("hide")
    $confirmError.classList.add("hide")
    $saveError.classList.add("hide")
    $confirmListLoad.classList.add("hide")
    $loadError.classList.add("hide")
    x = 0
    sumDisapear = []
    $hideRan = false
    $ran = false
    // localStorage.removeItem($storageKey)-----------------------------------part of the save feature
}

let x = 0
let y = 0
let idShiftFix = 0

function remove(){
    $remove.forEach((button) => {
        button.addEventListener('click', () => {
            button.parentElement.classList.toggle("disapear")
            button.parentElement.style.display = 'none'
            button.classList.remove("remove")
            if($acceptSave == true){
                preSave()
            }
        })
    })
}

//save section below ----------------------------------------------------------------------------------------------------
//this was my best attempt to save the items to local storage
//if you would like to see what it does, there are a few more items that need to be uncommented above this, they are noted as "part of the save feature"

// const $storageKey = "mtm6302-final-key"

// function preSave(){
//     addItem()
//     $itemList.children[$thing.length-2].classList.add("disapear")
//     $itemList.children[$thing.length-2].style.display = 'none'
//     save()
// }

// function save(){
//     $acceptSave = true
//     const $saveList = {front: $items,
//                         back: $thing,
//                         high: $idNum
//                     }
//     try{
//         localStorage.setItem($storageKey, JSON.stringify($saveList))
//         console.log("saved")
//     }
//     catch(error){
//         console.error(error)
//         $confirmItemAdd.classList.add("hide")
//         $confirmItemRemove.classList.add("hide")
//         $confirmListReset.classList.add("hide")
//         $confirmError.classList.add("hide")
//         $saveError.classList.remove("hide")
//         $confirmListLoad.classList.add("hide")
//         $loadError.classList.add("hide")
//     }
// }

// function loadList(){
//     try{
//     const $savedChoices = localStorage.getItem($storageKey)
//     if($savedChoices === null){
//       return
//     }
//     const $saveList = JSON.parse($savedChoices)
//     $items = $saveList.front
//     $thing = $saveList.back
//     $idNum = $saveList.high
//     $itemList.innerHTML = ($items.join(""))
//     $itemList.children[0].classList.add("disapear")
//     $itemList.children[0].style.display = 'none'
//     addItem()
//     $itemList.children[$thing.length-2].classList.add("disapear")
//     $itemList.children[$thing.length-2].style.display = 'none'
//     console.log($thing)
//     $confirmItemAdd.classList.add("hide")
//     $confirmItemRemove.classList.add("hide")
//     $confirmListReset.classList.add("hide")
//     $confirmError.classList.add("hide")
//     $saveError.classList.add("hide")
//     $confirmListLoad.classList.remove("hide")
//     $loadError.classList.add("hide")
//     }
//     catch(error){
//         console.error(error)
//         $confirmItemAdd.classList.add("hide")
//         $confirmItemRemove.classList.add("hide")
//         $confirmListReset.classList.add("hide")
//         $confirmError.classList.add("hide")
//         $saveError.classList.add("hide")
//         $confirmListLoad.classList.add("hide")
//         $loadError.classList.remove("hide")
//     }
// }

// loadList()
