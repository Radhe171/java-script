// async function somthing() {
//     let response= await fetch('https://jsonplaceholder.typicode.com/posts/1')
//     let data =await response.json();
//     console.log(response);  
// }

// somthing();

 
async function something() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Request failed:', error);
    }
}

something();