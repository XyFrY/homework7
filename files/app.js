let hasDownloadedResume = false;

document.getElementById("resumeBtn").addEventListener("click", function(){
    if (hasDownloadedResume == false){
        alert('Your resume is downloaded successfully!')
    }
    hasDownloadedResume = true;
});
    

function showGreeting(name){
    return "Hello my name is " + name + ". Welcome to my portfolio.";
}

const name = "Yale";

function daysUntilDeadLine(endDate){
    let currentDate = new Date();
    let end = new Date(endDate);
    let timeDifference = end - currentDate;
    let daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

    return daysDifference;
}
let endDate = '2025-12-03';
