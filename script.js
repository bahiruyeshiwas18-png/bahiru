// Dark / Light Mode
// Dark / Light Mode
function toggleMode() {
    document.body.classList.toggle("dark-mode");
}

// Search Kebele List
function searchKebele() {
    let input = document.getElementById("searchBox").value.toUpperCase();
    let list = document.getElementById("kebeleList");
    let items = list.getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {
        let text = items[i].innerText;
        if (text.toUpperCase().indexOf(input) > -1) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
}

let music = document.getElementById("myMusic");

    function volumeUp() {
        if (music.volume < 1) { 
            music.volume += 0.1; 
        }
    }

    function volumeDown() {
        if (music.volume > 0) { 
            music.volume -= 0.1; 
        }
    }
