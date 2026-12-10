setInterval(() => {
    let date = new Date();

    let hour = date.getHours()
    let minute = date.getMinutes()
    let second = date.getSeconds()
    
    let formatted_hour = (hour % 12 || 12);
    formatted_hour = formatted_hour < 10 ? `0${formatted_hour}` : formatted_hour;
    
    let formatted_minute = minute < 10 ? `0${minute}` : minute;
    let formatted_second = second < 10 ? `0${second}` : second;
    let ampm = hour >= 12 ? 'PM' : 'AM';
    
    const options = 
    {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric' 
    }

    h.innerHTML = formatted_hour
    m.innerHTML = formatted_minute
    s.innerHTML = formatted_second
    ap.innerHTML = ampm
    d.innerHTML = Intl.DateTimeFormat('en-US', options).format(date);

}, 1000)