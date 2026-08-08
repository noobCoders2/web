const form =  document.querySelector('#SignUpForm');

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try{
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        alert(result.message);
        console.log(result);

    }catch (error) {
        console.error('Signup failed:', error);
        alert(
            "Something went wrong. Please try again later."
        )
    }
})
