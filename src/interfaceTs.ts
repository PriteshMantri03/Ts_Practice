type ChaiOrder = {
    type: string;
    sugar: number;
    strong: Boolean
};


function makechai(order: ChaiOrder){
    console.log(order);

}

function serverchai(order:ChaiOrder){
    console.log(order);

}

// type TeaRecipe = {
//     water : number;
//     milk : number
// }
interface TeaRecipe  {
    water : number;
    milk : number
}

// class MasalaChai implements TeaRecipe {
//     water = 100;
//     milk =50;
// }

// type cupsize = "small" | "large"
interface cupsize {
    size: "small" | "large"

}

class chai implements cupsize{
    size: "small" | "large"= "large";
}

type teatype = "masala" | "ginger" | "lemon"

function orderchai(t: teatype){
    console.log(t);

}

type BaseChai = {tealeaves: number}
type Extra = {masala: number}

type MasalaChai = BaseChai & Extra

const cup : MasalaChai = {
    tealeaves: 2,
    masala: 1
}

type user = {
    username: string;
    bio?: string
}

const u1: user = {username: "Hitesh"}
const u2: user = {username: "Hitesh", bio: "hitesh.ai"}

type Config = {
    readonly appName: string
    version: number
} 

const cfg: Config = {
    appName: "Masterji",
    version: 1 
}
//  cfg.appName = "chaicode"

