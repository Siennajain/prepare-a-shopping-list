var myForm = document.getElementById("myForm")
var myInput = document.getElementById("myInput")
var myItems = document.getElementById("myItems")

myForm.addEventListener("submit",
    function (event) {
        event.preventDefault(
            addItem(myInput.value)
        )
    }
)

function addItem(inputitem) {
    var item = `<li> ${inputitem} <input type="checkbox"></li>`
    myItems.insertAdjacentHTML("beforeend", item)
    myInput.value = ''
    myInput.focus()
}

function deleteElement(Delete) {
    Delete.parentElement.remove()
}