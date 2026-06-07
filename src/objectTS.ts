const chai = {
    name: "masala chai",
    price: 20,
    isHot: true
} 

// {
//     name: string;
//     price: number;
//     isHot: boolean
// }

let tea: {
    name: string;
    price: number;
    isHot: boolean
}

tea = {
    name: "Ginger Tea",
    price: 25,
    isHot: true
}

type Tea = {
    name: string;
    price: number;
    ingredients: string[]
}

const adrakchai: Tea={
    name: "Adrak Chai",
    price:25,
    ingredients: ["ginger", "tea leaves"]
}

type Cup = {size: string};
let smallcup: Cup = {size: "200ml"}

let bigcup = {size: "500ml", material: "steel"}

smallcup = bigcup

type Brew = {brewTime: number}
const coffee = {brewTime: 5, beans: "Arabica"}
const chaiBrew:Brew = coffee

type Chai = {
    name: string;
    price: number;
    isHot: boolean
}

const updateChai = (updates: Partial<Chai>) => {
    console.log("updating chai with", updates)
}
updateChai ({price: 25})
updateChai({isHot: false})
updateChai({})

type chaiorder = {
    name ?: string;
    quantity ?: number
}

const palceorder = (order: Required<chaiorder>) => {
    console.log(order);
}

palceorder({
    name: "Masala Chai",
    quantity: 2
})

type chaai = {
    name: string;
    price: number;
    isHot: boolean;
    ingredients: string[]
}

type BasicChaiInfo = Pick<Chai, "name" |"price">; 

const chaiInfo: BasicChaiInfo = {
    name: "Lemon Tea",
    price: 30
}

type newchaai = {
    name: string;
    price: number;
    isHot: boolean;
    secretTngredients: string[]
}

type PublicChai = Omit<Chai, "secretTngredients">; 