const pagetitle = document.getElementById("pagetitle");
const title = document.getElementById("title");
const content = document.getElementById("content");

function addword() {
    var word = document.getElementById("addword").value;

    localStorage.setItem("word"+(parseInt(localStorage.getItem("totalwords"))+1), word);
    localStorage.setItem("totalwords", parseInt(localStorage.getItem("totalwords"))+1);

    appendword(word);

    alert("i have a definition for that word");
}

function appendword(word) {
    var newword = document.createElement("p");
    newword.innerHTML = "<a href='?"+word+"'>"+word+"</a>";
    content.appendChild(newword);
}

appendword("fun fun with bun bun");
appendword("bullyism");
appendword("gooder");
appendword("funner");
appendword("eleventeen");

if (location.href.indexOf("?") > -1){
    word = location.href.substr(location.href.lastIndexOf("?")+1);

    document.getElementById("content").innerHTML = word.replace(/%20/g, " ") + " means " + word.replace(/%20/g, " ");
    pagetitle.textContent = "New New English | " + word.replace(/%20/g, " ");
    title.textContent = "New New English | " + word.replace(/%20/g, " ");
}

// dont judge me i dont wanna do jsons
for (i = 1; i <= localStorage.getItem("totalwords"); i++) {
    appendword(localStorage.getItem("word"+i));
}