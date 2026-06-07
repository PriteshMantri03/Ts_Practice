const chaiFlavours: string[] = ["Masala", "Adrak"]
const chaiprice: number[] =[10,20]

const rating: Array<number> =[45.5,5.0]

type Chai = {
    name: string;
    price: number
}

const menu: Chai[] = [
{name: "Masala", price: 15},
{name: "Adrak", price: 25},

]

const table: number [][] = [
[1, 2, 3],
[4, 5,6]
]

let chaiTuple: [string, number];
chaiTuple = ["Masala", 20]
// chaiTuple = [20, "Masala"]

let userInfo: [string, number, boolean?]
userInfo = ["hitesh", 100]
userInfo = ["hitesh", 100, true]

const location: readonly [number, number] = [28.66,32.22]

const chaiItems:[name: string, price:number]=["Masala", 25]

enum CupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE
enum Status {
    PENDING =100,
    SERVED, //101
    CANCELLED  //102
}

enum CHaiType {
    MASALA = " masala",
    GINGER = "ginger"
}

function makeChai(type: CHaiType){
    console.log(`Making: ${type}`);
}

makeChai(CHaiType.GINGER)


enum RandomEnum {
    ID =1,
    NAME = 'chai'
}