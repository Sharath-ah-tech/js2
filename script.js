a = 10
b = 20
function add(sum, callback){
    callback(sum)
}
function inputs(result){
    console.log("Added", result)
}
console.log(add(a+b, inputs))

dict1 = {
    name:"James",
    age:50,
    working:"yes"
}
arr=[1, 2, 3, 4]
dict2 = {
    ...dict1, 
    salary:250000,
    savings:20000,
    favourite_number:[...arr]
}
console.log(dict2)

function names(user, ...items){
    const{name, age} = user
    const order = {
        username : name,
        userage : age,
        items, 
        total:items.reduce((sum, item)=> sum+item.price, 0)
    }
    console.log("Order created", order)
}
names({name:"Arun", age:22},
    {name:"Book", price:200},
    {name:"Pen, price:50"}
)
const apiResponse = {
    id : 1,
    user: {name:"A",
        email:"a@gmail.com"
    }
}
const{
    user:{name, email}
}=apiResponse
console.log(name, email)
function generate(u){
    return `Name = ${u.name}, Email = ${u.email}`
}
console.log(generate(apiResponse.user))