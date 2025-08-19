$(document).ready(function() {

    $(".plan-start-btn").click(function(){
        window.location.href = "travel-landing.html";
    })

    var region = "";

    $(".country-btn").click(function(){
        region = region + $(this).text() + " ";
        $(this).css("background-color", "rgb(207, 194, 194)");
        $(".other-btn").css("display", "none");
    })


    $(".next-btn").click(function(){
        if(region == ""){
            alert("Please select a region");
        }else{
            window.location.href = "travel-region.html";
        }
    })

  


   

});