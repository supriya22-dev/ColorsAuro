let area=document.getElementById('area')

function changeBgColor(color){
area.style.background="none";
area.style.backgroundColor=color
}

function changeTextColor(color){
area.style.color=color;
}

function changeBgImage(bgname){
area.style.background=`url(${bgname})`
}

function changeFont(name){
area.style.fontFamily=name;
}