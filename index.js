let hourEl = document.querySelector(".hour");
let secondEl = document.querySelector(".second");
let minuteEl = document.querySelector(".minute");
const updateClock = () =>{
    const currentDate = new Date();
    setTimeout(updateClock,1000);
    const hour = currentDate.getHours();
    const minute = currentDate.getMinutes();
    const second = currentDate.getSeconds();

    const hourDeg = (hour/12)*360;
    hourEl.style.transform = `rotate(${hourDeg}deg)`;

    const minuteDeg = (minute/60)*360;
    minuteEl.style.transform = `rotate(${minuteDeg}deg)`;

    const secondDeg = (second/60)*360;
    secondEl.style.transform = `rotate(${secondDeg}deg)`;
}
updateClock();