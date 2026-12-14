async function getNameEmail() {
    let response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    
    const obj = await response.json();
    return obj.name+" "+ obj.email;
}

console.log(await getNameEmail());