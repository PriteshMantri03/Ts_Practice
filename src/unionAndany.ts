let subs: number | string = '1M'

let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending'

let airlinesSeat: 'aisle' | 'window' | 'midddle' = 'aisle'
airlinesSeat = 'aisle'

const orders =['12','20','28']


let currentorder;

for(let order of orders){
    if(order ==='28'){
        currentorder = order
        break
    }
}

type chaiorder = {
    type: string
    sugar: number
}

function ischaiorder(obj:any) :obj is chaiorder{
    return(
        typeof obj === "object" && 
        obj !== null && 
        typeof obj.type ==="string" &&
        typeof obj.sugar === "number"

    )
}

function serveorder(item: chaiorder | string){
    if(ischaiorder(item)){
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving custom chai: ${item}`
}

type MasalaChai = {type: "masala"; spicelevel: number};
type GingerChai = {type: "ginger"; amount: number};
type ElaichiChai = {type: "elaichi"; aroma: number};

type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai (order: Chai){
    switch (order.type) {
        case "masala":
            return `Masala chai`
            break;
        case "elaichi":
            return `elaichi chai`
            break;
        case "ginger":
            return `ginger chai`
            break;
    
    }
}

function brew(order:MasalaChai | GingerChai){
    if("spicelevel" in order){
        
    }
}

