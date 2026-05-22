import{test,expect} from '@playwright/test'
test('GET request in Playwright',async({request})=>{ //sends request to API Endpoints
    const response=await request.get('https://jsonplaceholder.typicode.com/users') 
    expect(response.ok()).toBeTruthy() //checks if the response stored in the variable "response" is status code 200
    const data=await response.json() //converts status code[response] to key value pairs and stores to variable "data"
    console.log(data) 
    expect(data.length).toBeGreaterThan(0) //makes sure to check atleast one data
    // checks value in data is 0 or not.
})

test('POST request to create user',async({request})=>{
    const response=await request.post('https://jsonplaceholder.typicode.com/users',{
        data:{
            name : "Anu",
            email : "anu@gmail.com",
            phn : "4556"

        }
    })
    expect(response.status()).toBe(201)
    const data=await response.json() //converts status code[response] to key value pairs and stores to variable "data"
    console.log(data)
    expect(data.name).toBe("Anu")
})

test('PUT request update user',async({request})=>{
    const response=await request.put('https://jsonplaceholder.typicode.com/users/10',{
        data: {
    "id": 10,
    "name": "Anu",
    "username": "Moriah.Stanton",
    "email": "Rey.Padberg@karina.biz",
    "address": {
      "street": "Trivandrum",
      "suite": "Suite 198",
      "city": "Lebsackbury",
      "zipcode": "31428-2261",
      "geo": {
        "lat": "-38.2386",
        "lng": "57.2232"
      }
    },
    "phone": "024-648-3804",
    "website": "ambrose.net",
    "company": {
      "name": "Hoeger LLC",
      "catchPhrase": "Centralized empowering task-force",
      "bs": "target end-to-end models"
    }
  }
    })
    expect(response.status()).toBe(200)
    const data=await response.json() //converts status code[response] to key value pairs and stores to variable "data"
    console.log(data)

})

test('PATCH request update user',async({request})=>{
    const response = await request.patch('https://jsonplaceholder.typicode.com/users/10',{
        data: {
            name : "anu"
        }
    })
    expect(response.status()).toBe(200)
    const data=await response.json() 
    expect(data.name).toBe("anu")
    console.log(data)
   

})

test.only('DELETE request update user',async({request})=>{
    const response = await request.delete('https://jsonplaceholder.typicode.com/users/4',{})
    expect(response.status()).toBe(200)
    const data=await response.json() 
    console.log(data)
   

})