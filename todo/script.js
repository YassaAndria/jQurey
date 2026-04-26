$(document).ready(function () {

    function updateStatistics() {
        var total = $("#taskList li").length;
        var completed = $("#taskList li.completed").length;
        var active = total - completed;

        $("#totalTasks").text(total);
        $("#completedTasks").text(completed);
        $("#activeTasks").text(active);
    }

    $("#addBtn").on("click", function () {
        var taskVal = $("#taskInput").val();
        
        if (taskVal !== "") {
            var li = $("<li></li>").hide();
            var spanText = $("<span class='task-text'></span>").text(taskVal);
            var actionsDiv = $("<div class='action-btns'></div>");
            
            var btnComplete = $("<button class='complete-btn'>Done</button>");
            var btnEdit = $("<button class='edit-btn'>Edit</button>");
            var btnDelete = $("<button class='delete-btn'>Delete</button>");

            actionsDiv.append(btnComplete).append(btnEdit).append(btnDelete);
            li.append(spanText).append(actionsDiv);
            
            $("#taskList").append(li);
            li.slideDown(300);
            
            $("#taskInput").val("");
            updateStatistics();
        }
    });

    $("#taskList").on("click", ".delete-btn", function () {
        $(this).closest("li").slideUp(300, function () {
            $(this).remove();
            updateStatistics();
        });
    });

    $("#taskList").on("click", ".complete-btn", function () {
        $(this).closest("li").toggleClass("completed");
        updateStatistics();
    });

    $("#taskList").on("click", ".edit-btn", function () {
        var taskSpan = $(this).closest("li").find(".task-text");
        var oldText = taskSpan.text();
        var newText = prompt("Edit Task:", oldText);
        
        if (newText !== null && newText !== "") {
            taskSpan.text(newText);
        }
    });

    $("#searchInput").on("keyup", function () {
        var searchVal = $(this).val().toLowerCase();
        $("#taskList li").filter(function () {
            $(this).toggle($(this).find(".task-text").text().toLowerCase().indexOf(searchVal) > -1);
        });
    });

    $(".filter-btn").on("click", function () {
        var status = $(this).attr("data-filter");
        
        if (status === "all") {
            $("#taskList li").fadeIn(200);
        } else if (status === "active") {
            $("#taskList li").hide().filter(function() {
                return !$(this).hasClass("completed");
            }).fadeIn(200);
        } else if (status === "completed") {
            $("#taskList li").hide().filter(".completed").fadeIn(200);
        }
    });

    if ($.fn.sortable) {
        $("#taskList").sortable();
    }

});