interface chai{
    flavour: string
    price: number
    milk?: boolean
}

const masala:chai = {
    flavour: "masala",
    price:30
};

interface Shop{
    readonly id: number
    name: string
}

const s: Shop = {id: 1, name: "CHaicode caffe"}

interface Discountcalulator{
    (price: number) : number
}
const apply50:Discountcalulator = (p) =>p*0.

interface TEaMachine{
    start(): void;
    stop(): void;
}

const machine: TEaMachine = {
    start(){
        console.log("start");
    },
    stop(){
        console.log("stop");
    }
}

interface Chairatings{
    [falvour:string]: number
}

const ratings:Chairatings = {
     masala: 4.5,
     ginger: 4.5,
}

interface User{
    name: string
}

interface User{
    age:number
}

const u:User = {
    name:"Hitesh",
    age: 42
}

interface A {a:string}
interface B {b:string}

interface C extends A,B {}

