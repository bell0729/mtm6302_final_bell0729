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
let selectedFilter = 1
let $totalBack = 0
let $passed = false
let $thingNum = 0
let idNum = 0
let $lastMark = [-1]
let $highestMark = 0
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
let sumDisapear = []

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
    $totalBack = 0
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

$submit.addEventListener("click", addItem)
function addItem(){
    $thing.push({
        id: idNum,
        name: $thing.at($thingNum).name = $lentName.value,
        item: $thing.at($thingNum).item = $itemName.value,
        lent: $thing.at($thingNum).lent,
        away: $thing.at($thingNum).away
    })
    htmlAdd()
    saveAway()
    $back = document.querySelectorAll(".mark-as-back")
    $remove = document.querySelectorAll(".remove")
    // console.log($remove)
    markAsBackClick()
    remove()
    idNum++
    $lentName.value = ""
    $itemName.value = ""
    // $confirmItemAdd.classList.remove("hide") this shows the update message, disabled for speed
    $confirmItemRemove.classList.add("hide")
    $confirmListReset.classList.add("hide")
    $confirmError.classList.add("hide")
}

function saveAway(){
    let awayFind = Array.from(document.querySelectorAll('li'))
    for(i=0; i<$thing.length-1; i++){
        if(awayFind[i].classList.contains("disapear") == false){//-------------------------------------------------new remove feature
            if($thing.at(i).away == false){
                awayFind[i].classList.add("back")
                let $markBackButton = awayFind[i].children[3]
                $markBackButton.classList.add("font-smaller")
                $markBackButton.textContent = "Mark as away"
            }
        }
        // if($thing.at(i).away == false && $ran == false){----------------------------previous remove feature
        //     awayFind[i-2].classList.add("back")
        //     let $markBackButton = awayFind[i].children[3]
        //     $markBackButton.classList.add("font-smaller")
        //     $markBackButton.textContent = "Mark as away"
        //     awayFind[i-1].classList.remove("back")
        //     awayFind[i].classList.remove("back")
        // }
        // if($thing.at(i).away == false && $ran == true){
        //     awayFind[i].classList.add("back")
        //     awayFind[i+1].classList.remove("back")
        //     let $markBackButton = awayFind[i].children[3]
        //     $markBackButton.classList.add("font-smaller")
        //     $markBackButton.textContent = "Mark as away"
        //     $ran = false
        // }
    }
    // $thing.at(idNum).away = true-----------------------------------------------------previous remove feature
}

function htmlAdd(){
    $items.push(`<li id="${idNum}" class="item">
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
                console.log("work")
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
                if($thing.at(index).away == true){
                    $lastMark.push(index)
                }
                if($thing.at(index).away == false){
                    $lastMark = $lastMark.filter(num => num !== index)
                }
                $highestMark = Math.max(...$lastMark)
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
    x = 0
}

let x = 0
let y = 0
let idShiftFix = 0

// function remove(){--------------------------------------------------------old remove feature
//     $remove.forEach((button, index) => {
//         button.addEventListener('click', () => {
//             if($passed == false){
//                 for(i=idNum; i>1; i--){
//                     $thing.at(i).away = $thing.at(i-1).away
//                 }
//             }
//             $passed = true
//             $ran = true
//             $thing.splice(index, 1)
//             for(z=0; z<$thing.length; z++){
//                 $thing.at(z).id -= idShiftFix
//             }
//             for(i=0; i<idNum; i++){
//                 if(i < index){
//                     $thing.at(i).id++
//                 }
//                 if(i == 0){
//                     $thing.at(i).id = 0
//                 }
//             }
//             idShiftFix=1
//             x=0
//             idNum--
//             $items.splice(index-1, 1)
//             $itemList.innerHTML = ($items.join(""))
//             $remove = document.querySelectorAll(".remove")
//             console.log(idNum)
//             console.log($items)
//             console.log($thing)
//             afterRemove()
//             y++
//             if($highestMark < index){
//                 for(i=$thing.length-1; i>0; i--){
//                     if($thing.at(i).away == false){
//                         $thing.at(i).away = true
//                         if(y==1){
//                             $thing.at(i+y).away = false
//                         }
//                         else{
//                             $thing.at(i).away = false
//                         }
//                     }
//                 }
//                 //GLITCHESSSSSS item below one that is visibly false becomes visibly false once after any above item removed
//             }
//             saveAway()
//             remove()
//         })
//     })
// }

// function afterRemove(){
//     $remove.forEach((button, index) => {
//         button.addEventListener('click', () => {
//             button.parentElement.classList.toggle("back")
//             if($thing.at(index).away == true){
//                 $thing.at(index-x).away = false
//                 console.log(x,"hi")
//             }
//         })
//     })
// }
function remove(){//-----------------------------------------------------------------------------------------------new remove feature
    $remove.forEach((button, index) => {
        button.addEventListener('click', () => {
            // button.parentElement.classList.toggle("hide")
            button.parentElement.classList.toggle("disapear")
            button.parentElement.style.display = 'none'
            button.classList.remove("remove")
        })
    })
}