//we will use the promise and async await to avoid callback functions
//give me code for that!!Sure! Here's an example of how to use Promises and async/await to avoid callback functions in JavaScript:```javascript
// Example of using Promises
function fetchData(url) {
    return new Promise((resolve, reject) => {
        // Simulating an asynchronous operation (e.g., fetching data from an API)
        setTimeout(() => {
            const data = { message: 'Data fetched successfully!' };
            resolve(data);
        }, 2000);
    });
}

// Using the Promise
fetchData('https://api.example.com/data')
    .then(data => {
        console.log(data.message);
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });


