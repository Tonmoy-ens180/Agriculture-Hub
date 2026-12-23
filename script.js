function updateTime(){
    const date = new Date();
    const day = String(date.getDate()).padStart(2,0);
    const month = String(date.getMonth()).padStart(2,0);
    const year = String(date.getFullYear()).padStart(2,0);
    const hour =String(date.getHours() % 12 | 0).padStart(2,0);
    const min = String(date.getMinutes()).padStart(2,0);
    const sec = String(date.getSeconds()).padStart(2,0);
    document.getElementById("footer-dt").textContent = `${hour}:${min}:${sec} , ${day}/${month}/${year}`;
}

setInterval(updateTime, 1000);