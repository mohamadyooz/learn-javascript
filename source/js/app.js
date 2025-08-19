
const $ = document
const colorBox = $.querySelectorAll('.color-box')
const input = $.getElementById('input-field')
const saveBtn = $.getElementById('btn-save')
const deleteBtn = $.getElementById('btn-delete')
const list = $.getElementById('listed')

colorBox.forEach(function (color) {
    color.addEventListener('click', function (event) {
        let colorBg = event.target.style.backgroundColor
        input.style.backgroundColor = colorBg
    })
})

function save() {
    if (input.value) {
        const newDiv1 = $.createElement('div')
        newDiv1.className = 'card shadow-sm rounded'
        newDiv1.style.backgroundColor = input.style.backgroundColor

        const newP = $.createElement('p')
        newP.className = 'card-text p-3'
        newP.innerHTML = input.value

        list.appendChild(newDiv1)
        newDiv1.appendChild(newP)
    } else {
        alert('please enter name card')
    }
}

list.addEventListener('click', function (event) {
    event.target.parentElement.remove()
})

$.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        save()
    }
})

function deleted() {
    input.value = ''
    input.style.backgroundColor = ''
}


deleteBtn.addEventListener('click', deleted)
saveBtn.addEventListener('click', save)