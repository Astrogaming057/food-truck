const button = document.getElementById('submit')
const h2 = document.querySelector('h2');

button.addEventListener('click', (event) => {})

async function addMenuItem() {
    const name = document.getElementById('name').value
    const description = document.getElementById('description').value
    const price = parseFloat(document.getElementById('price').value)
    const image = document.getElementById('image').value
    const body = { name, description, price, image }
    const response = await fetch('/api/v1/menu', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    })
    if (response.ok) {
        h2.textContent = 'Menu item added successfully!'
    } else {
        h2.textContent = 'Failed to add menu item.'
    }
}
