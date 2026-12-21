const sold=new Set(['Collare Divinum','Stella','Signum','Cor','Umbra'])

export function Sold({name}:{name:string}){
 return sold.has(name)?<span className="sold">sold</span>:null
}
