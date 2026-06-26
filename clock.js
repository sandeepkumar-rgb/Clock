function updateclock()
{
    const now=new Date();
    const hours=now.getHours().toString().padStart(2 ,'0');
    const ampm=hours>=12 ? 'PM': 'AM'
    const minutes=now.getMinutes().toString().padStart(2 ,'0');
    const seconds=now.getSeconds().toString().padStart(2 ,'0');
          const daynames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayIndex = now.getDay();
    const dayName = daynames[dayIndex];
      const dates=now.getDate()
    const timesting=`${hours}:${minutes}:${seconds} ${ampm}`
    const datesting=`${dayName},${dates}`
        document.querySelector('.clock').textContent=timesting
        document.querySelector('.weeks').textContent=datesting
}
updateclock()
setInterval(updateclock,1000)