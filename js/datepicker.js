$(function(){
    $('.close-btn').on('click', function(){
        window.location.href = 'index.html';
    });
    $('.back-link').on('click', function(e){
        e.preventDefault();
        window.history.back();
    });


    // sprayDate(1, month);
    // sprayDate(2, month);
    // nowDate = new Date();
    // fulldayofMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    let currentDate = new Date();
    let weekend = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
   

    function renderCalendar(num,date) {
        const year = date.getFullYear();
        const month = date.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const dayweek  = new Date(year, month, 1).getDay();
        let calendar = $('#calendar' + num);
        const monthNames = ["January", "February", "March", "April", "May", "June",
                            "July", "August", "September", "October", "November", "December"];
        $('#monthYear').text(`${monthNames[month]} ${year}`);
        calendar.empty();
        for (let day = -6; day <=42 ; day++) {
            if(day <= 0){calendar.append(`<div class="day">${weekend[day + 6]}</div>`);}
            else if(day > dayweek && day <= dayweek + daysInMonth) {
                if(day == currentDate.getDate()+dayweek){
                    calendar.append(`<div class="day" style="background-color: #f0f0f0; color:black">${day - dayweek}</div>`);
                }else{
                    calendar.append(`<div class="day">${day - dayweek}</div>`);
                }
            }else {
                calendar.append(`<div class="day" style="border: none;color:rgba(0,0,0,0);">X</div>`);
            }
            if(day%7 == 0 ) calendar.append(`<br>`);
        }
        $('.day').on('click', function () {
            alert(`You clicked on: ${$(this).text()} ${monthNames[month]} ${year}`);
        });
    }


    $('#prev').click(function () {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar(currentDate);
    });
    $('#next').click(function () {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar(currentDate);
    });
    $(function () {
      renderCalendar(1,currentDate);
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar(2,currentDate);
    });

});