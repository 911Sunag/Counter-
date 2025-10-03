const Ibtn = document.getElementById("inbtn");

const Rbtn = document.getElementById("rebtn");

const Dbtn = document.getElementById("debtn");

const label = document.getElementById("label1");

let count = 0;

Ibtn.onclick = function(){
    count++;
    label.textContent = count;
        
}

Rbtn.onclick = function(){
    count = 0;
    label.textContent = count;

}

Dbtn.onclick = function(){
    count--;
    label.textContent = count;
}