let input = document.querySelector(".originaltext input")
input.addEventListener("keyup", function (event) {
    let text = document.querySelector(".text input")
    text.value = input.value
})