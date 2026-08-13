const form = document.getElementById("editForm");
const avatarInput = document.querySelector('input[type="file"][name="avatar"]');
const avatarPreview = document.getElementById('avatarPreview');
const currentImageContainer = document.getElementById('currentImageContainer');

const firstNameInput  = document.querySelector("input[name='firstName']");
const middleNameInput = document.querySelector('input[name="middleName"]');
const lastNameInput = document.querySelector('input[name="lastName"]');
const birthdayInput = document.querySelector('input[name="birthday"]');
const genderInput = document.getElementById('gender');
const addressInput = document.querySelector('input[name="address"]');
const emailInput = document.querySelector('input[name="email"]');

function getUserId(){
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

const userId = getUserId();

async function fetchUser() {
    if (!userId) {
        alert('Missing user id');
        return;
    }

    const res = await fetch(`/api/profile/${userId}`);
    if (!res.ok) {
        const error = await res.json();
        alert(error.message || 'Could not load profile');
        return;
    }

    const user = await res.json();

    // Backend returns snake_case fields (first_name, etc.)
    firstNameInput.value = user.first_name || '';
    middleNameInput.value = user.middle_name || '';
    lastNameInput.value = user.last_name || '';
    birthdayInput.value = user.birthday ? user.birthday.split('T')[0] : '';
    genderInput.value = user.gender || '';
    addressInput.value = user.address || '';
    emailInput.value = user.email || '';

    if (user.avatar) {
        // Preserve the current avatar path in a hidden field.
        // If the user doesn't upload a replacement photo, the server
        // will use this existing value instead of clearing the avatar.
        currentImageContainer.innerHTML = `
            <p>Current photo:</p>
            <img src="${user.avatar}" alt="Current avatar" width="80" />
            <input type="hidden" name="currentImage" value="${user.avatar}" />
        `;
        avatarPreview.innerHTML = `<img src="${user.avatar}" alt="Current avatar" />`;
    }
}

// Live preview when a new photo is chosen
avatarInput.addEventListener('change', () => {
    const file = avatarInput.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('Please choose an image file.');
        avatarInput.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        avatarPreview.innerHTML = `<img src="${reader.result}" alt="Preview" />`;
    };
    reader.readAsDataURL(file);
});

// Handle the actual update submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    try {
        const res = await fetch(`/api/profile/${userId}`, {
            method: 'PUT',
            body: formData
        });

        const result = await res.json();

        if (!res.ok) {
            alert(result.message || 'Update failed');
            return;
        }

        alert(result.message);
        window.location.href = `profile.html?id=${userId}`;

    } catch (error) {
        console.error('Update failed:', error);
        alert('Something went wrong. Please try again.');
    }
});

fetchUser();
