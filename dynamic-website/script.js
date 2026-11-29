const announcementList =
    document.getElementById("announcementList");

const announcementForm =
    document.getElementById("announcementForm");

// Function to display announcements
function loadAnnouncements() {

    fetch("/announcements")
        .then(response => response.json())
        .then(data => {

            announcementList.innerHTML = "";

            data.forEach(item => {

                const card = document.createElement("div");

                card.className = "col-md-6";

                card.innerHTML = `
                    <div class="card h-100">
                        <div class="card-body">
                            <h5 class="card-title">
                                ${item.title}
                            </h5>

                            <p class="card-text">
                                ${item.message}
                            </p>
                        </div>
                    </div>
                `;

                announcementList.appendChild(card);

            });

        })
        .catch(error => {
            console.log("Error:", error);
        });
}

// Add a new announcement
announcementForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("title").value;
    const message = document.getElementById("message").value;

    fetch("/announcements", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            message: message
        })
    })
    .then(response => response.json())
    .then(data => {

        announcementForm.reset();

        loadAnnouncements();

        alert("Announcement added successfully!");

    })
    .catch(error => {
        console.log("Error:", error);
    });

});

// Load announcements when page opens
loadAnnouncements();