let str:any ="Type script";

let num:number = (<string>str).length

let num2:number = (str as string).length

let x:any;
let y:unknown

let z = x + 5;


let id:string | number;

id = 12;
id = "12";

function sum(a: string | number, b: number): number {
    return (a as number) +b;
}

sum(2, 2);

let obj: {name:string; age: number | string; isMarrid: string | boolean
    name: "olim",
    age: "28",
    isMarrid: true,
};
type isMarrid







type personType ={
    name?: string;
    readonly age: number;
    salary?: string;
    location: {
        city: string;
    };
};

let person: personType = {
    name: "Olim",
    age: 22,
    salary:"12000000",
    location: {
        city: "Samarqand",
    },
};

let person1: personType = {
    name: "Fotima",
    age: 18,
    salary:"12000000",
    location: {
        city: "Toshkent",
    },
};


if ("salary" in person1){
    console.log("Bor");
} else {
    console.log("Yoq");
}
console.log(status1);