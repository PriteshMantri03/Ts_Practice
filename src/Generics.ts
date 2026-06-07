function warpInArray<T>(item: T): T[]{
    return [item]
}

warpInArray("masala")
warpInArray(42)
warpInArray({flavour: "Ginger"})

function pair<A,B>(a:A, b:B):[A,B]{
    return[a,b]
}

pair("masala", 20)
pair("masala", {falvour:"Ginger"})

interface Box<T> {
    content: T
}

const numberBox: Box<number> = {content:10}
const numberBoxCup: Box<string> = {content:"10"}

interface ApiPromise<T>{
    status:number,
    data:T
}

const res: ApiPromise<{falvour:string}> = {
    status:200,
    data: {falvour:"masala"}
}