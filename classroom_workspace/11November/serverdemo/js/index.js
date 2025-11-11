const BASE_API_URL = 'http://localhost:5000'; // You can replace this with your mock server URL

/*
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('loadUsersBtn').addEventListener('click', function () {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', `${BASE_API_URL}/users`, true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                const users = JSON.parse(xhr.responseText);
                const userList = document.getElementById('userList');
                userList.innerHTML = ''; // Clear previous content
                users.forEach(user => {
                    const userItem = document.createElement('div');
                    userItem.textContent = `${user.id}: ${user.name}`;
                    userList.appendChild(userItem);
                });
            } else {
                console.error('Failed to fetch users:', xhr.status, xhr.statusText);
            }
        };

        xhr.onerror = function () {
            console.error('An error occurred during the XHR request.');
        };

        xhr.send();
    });
});

*/

$(document).ready(function () {
    $('#loadUsersBtn').on('click', function () {
        $.ajax({
            url: `${BASE_API_URL}/users`,
            method: 'GET',
            success: function (users) {
                const $userList = $('#userList');
                $userList.empty(); // Clear previous content

                users.forEach(user => {
                    $('<div>')
                        .text(`${user.id}: ${user.name}`)
                        .appendTo($userList);
                });
            },
            error: function (xhr, status, error) {
                console.error('Failed to fetch users:', status, error);
            }
        });
    });
});
