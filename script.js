const ctx = document.getElementById('chart').getContext('2d');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Exercise',
                data: [2, 4, 3, 5, 6, 7, 5],
                borderColor: 'blue',
                fill: false
            },
            {
                label: 'Meals',
                data: [3, 2, 4, 3, 5, 4, 6],
                borderColor: 'red',
                fill: false
            },
            {
                label: 'Sleep',
                data: [6, 7, 8, 6, 7, 8, 7],
                borderColor: 'green',
                fill: false
            }
        ]
    }
});