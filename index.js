
// get dom


const addBookmarkBtn = document.getElementById('add-bookmark-btn');
const bookmarkList = document.getElementById('bookmark-list');
const bookmarkNameInput = document.getElementById('bookmark-name');
const bookmarkUrlInput = document.getElementById('bookmark-url');
const textArea = document.getElementById('bookmark-note');


document.addEventListener('DOMContentLoaded', () => {
    // load bookmarks from local storage
    loadBookmarks();
});

addBookmarkBtn.addEventListener('click', function() {

    const name = bookmarkNameInput.value.trim();
    const url = bookmarkUrlInput.value.trim();
    const note = textArea.value.trim();

   if (!name || !url) {
          alert('Please enter both name and URL');
          return;
   }else {
          if(!url.startsWith('http://') && !url.startsWith('https://')) {
              alert('Please enter a valid URL starting with http:// or https://');
              return;
          }

          addBookmark(name, url, note);
          saveBookmark(name, url, note);

          bookmarkNameInput.value = '';
          bookmarkUrlInput.value = '';
          textArea.value = '';
        }
});



function addBookmark(name,url){
    const li = document.createElement('li');
    const link = document.createElement('a');


    link.href = url;
    link.textContent = name;
    link.target = '_blank'; // open in new tab

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';

    li.addEventListener('click',function(){
        window.open(url,'_blank');
    });

    removeButton.addEventListener('click', function(e) {
        e.stopPropagation();
        bookmarkList.removeChild(li);
        removeBookmarkFromStorage(name, url);
    })

    li.appendChild(link);
    li.appendChild(removeButton);
    li.classList.add('bookmark-list');

    bookmarkList.appendChild(li);

}




function getBookmarksFromStorage() {
    const bookmarks = localStorage.getItem('bookmarks');
    return bookmarks ? JSON.parse(bookmarks) : [];
}


function saveBookmark(name,url){
    const bookmarks = getBookmarksFromStorage();

    bookmarks.push({name, url});
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

function loadBookmarks() {
    const bookmarks = getBookmarksFromStorage();
    bookmarks.forEach((bookmark)=>{
        addBookmark(bookmark.name,bookmark.url);
    })
};


function removeBookmarkFromStorage(name,url){
    let bookmarks = getBookmarksFromStorage();
    bookmarks = bookmarks.filter((bookmark)=>{
       return  bookmark.name !==name || bookmark.url !== url;
    });

    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}