
/*const bookmarkForm = document.getElementById('bookmarkForm');
const siteNameInput = document.getElementById('siteName');
const siteUrlInput = document.getElementById('siteUrl');
const bookmarksList = document.getElementById('bookmarksList'); 
const validationMessage = document.getElementById('validationMessage');
let bookmarks = localStorage.getItem('bookmarks') ? 
                JSON.parse(localStorage.getItem('bookmarks')) : 
                [];
function validateURL(urlString) {
    try {
        const url = new URL(urlString);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (e) {
        const prefixedUrl = `https:${urlString} `;
        try {
            const url = new URL(prefixedUrl);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch (e) {
            return false;
        }
    }
}
function addBookmark(e) {
    e.preventDefault();
    const name = siteNameInput.value.trim();
    let url = siteUrlInput.value.trim();
    if (!name || !url) {
        validationMessage.textContent = 'الرجاء ملء جميع الحقول.';
        return;
    }
    if (!validateURL(url)) {
        validationMessage.textContent = 'الرجاء إدخال رابط (URL) صحيح. مثال: google.com أو https://google.com';
        return;
    }
    validationMessage.textContent = '';
    if (!url.match(/^(http|https):\/\//i)) {
        url =` https:${url} `;
    }
    const bookmark = {
        name: name,
        url: url
    };
    bookmarks.push(bookmark);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    siteNameInput.value = '';
    siteUrlInput.value = '';
    displayBookmarks();
}
function displayBookmarks() {
    bookmarksList.innerHTML = ''; 
    bookmarks.forEach((bookmark, index) => {
        const row = document.createElement('tr');
        const indexCell = document.createElement('td');
        indexCell.textContent = index + 1;
        row.appendChild(indexCell);
        const nameCell = document.createElement('td');
        nameCell.textContent = bookmark.name;
        row.appendChild(nameCell);
        const visitCell = document.createElement('td');
        const visitBtn = document.createElement('button');
        visitBtn.classList.add('btn', 'btn-visit');
        visitBtn.innerHTML = '<i class="fas fa-eye"></i> Visit'; 
        visitBtn.onclick = () => window.open(bookmark.url, '_blank');
        visitCell.appendChild(visitBtn);
        row.appendChild(visitCell);
        const deleteCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('btn', 'btn-delete');
        deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i> Delete'; 
        deleteBtn.onclick = () => deleteBookmark(index);
        deleteCell.appendChild(deleteBtn);
        row.appendChild(deleteCell);
        bookmarksList.appendChild(row);
    });
}
function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    displayBookmarks();
}
bookmarkForm.addEventListener('submit', addBookmark);
displayBookmarks();
*/
const bookmarkForm = document.getElementById('bookmarkForm');
const siteNameInput = document.getElementById('siteName');
const siteUrlInput = document.getElementById('siteUrl');
const bookmarksList = document.getElementById('bookmarksList');
const validationModal = document.getElementById('validationModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const errorList = document.getElementById('errorList');
let bookmarks = localStorage.getItem('bookmarks') ? 
                JSON.parse(localStorage.getItem('bookmarks')) : 
                [];
function validateURL(urlString) {
    try {
        const url = new URL(urlString);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (e) {
        const prefixedUrl =` https:${urlString}` ;
        try {
            const url = new URL(prefixedUrl);
            return( url.protocol === 'http:' || url.protocol === 'https:')&& url.hostname.includes('.');
        } catch (e) {
            return false;
        }
    }
}
function displayValidationModal(errors) {
    errorList.innerHTML = ''; 
    errors.forEach(errorText => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${errorText}` ;
        errorList.appendChild(li);
    });
    validationModal.style.display = 'flex'; 
}
closeModalBtn.addEventListener('click', () => {
    validationModal.style.display = 'none';
});
validationModal.addEventListener('click', (e) => {
    if (e.target === validationModal) {
        validationModal.style.display = 'none';
    }
});
function addBookmark(e) {
    e.preventDefault();
    const name = siteNameInput.value.trim();
    let url = siteUrlInput.value.trim();
    const errors = [];
    if (name.length < 3) {
        errors.push('Site name must contain at least 3 characters');
    }
    if (!validateURL(url)) {
        errors.push('Site URL must be a valid one');
    }
    if (errors.length > 0) {
        displayValidationModal(errors);
        return;
    }
    if (!url.match(/^(http|https):\/\//i)) {
        url =` https:${url} `;
    }

    const bookmark = {
        name: name,
        url: url
    };
    bookmarks.push(bookmark);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    siteNameInput.value = '';
    siteUrlInput.value = '';
    displayBookmarks();
}
function displayBookmarks() {
    bookmarksList.innerHTML = ''; 
    bookmarks.forEach((bookmark, index) => {
        const row = document.createElement('tr');
        const indexCell = document.createElement('td');
        indexCell.textContent = index + 1;
        row.appendChild(indexCell);
        const nameCell = document.createElement('td');
        nameCell.textContent = bookmark.name;
        row.appendChild(nameCell);
        const visitCell = document.createElement('td');
        const visitBtn = document.createElement('button');
visitBtn.classList.add('btn', 'btn-visit');
        visitBtn.innerHTML = '<i class="fas fa-eye"></i> Visit'; 
        visitBtn.onclick = () => window.open(bookmark.url, '_blank');
        visitCell.appendChild(visitBtn);
        row.appendChild(visitCell);
        const deleteCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('btn', 'btn-delete');
        deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i> Delete'; 
        deleteBtn.onclick = () => deleteBookmark(index);
        deleteCell.appendChild(deleteBtn);
        row.appendChild(deleteCell);
        bookmarksList.appendChild(row);
    });
}
function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    displayBookmarks();
}
bookmarkForm.addEventListener('submit', addBookmark);
displayBookmarks();