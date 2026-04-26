$(document).ready(function () {

    function updateSummary() {
        var totalSlots = $(".slot").length;
        var booked = $(".slot.booked").length;
        var remaining = totalSlots - booked;

        $("#bookedCount").text(booked);
        $("#remainingCount").text(remaining);
    }

    $("#slotsList").on("click", ".book-btn", function () {
        var btn = $(this);
        var slot = btn.closest(".slot");
        
        slot.fadeOut(200, function() {
            slot.removeClass("available").addClass("booked");
            slot.find(".status-label").text("Booked");
            btn.replaceWith("<button class='cancel-btn'>Cancel</button>");
            slot.fadeIn(200);
            updateSummary();
        });
    });

    $("#slotsList").on("click", ".cancel-btn", function () {
        var btn = $(this);
        var slot = btn.closest(".slot");

        slot.fadeOut(200, function() {
            slot.removeClass("booked").addClass("available");
            slot.find(".status-label").text("Available");
            btn.replaceWith("<button class='book-btn'>Book Now</button>");
            slot.fadeIn(200);
            updateSummary();
        });
    });

    $(".filter-btn").on("click", function () {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        var filterValue = $(this).attr("data-filter");

        if (filterValue === "all") {
            $(".slot").slideDown();
        } else if (filterValue === "available") {
            $(".slot").hide().filter(".available").slideDown();
        } else if (filterValue === "booked") {
            $(".slot").hide().filter(".booked").slideDown();
        }
    });

    updateSummary();
});