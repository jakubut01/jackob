import {useState,type ImgHTMLAttributes} from 'react'

export function mobileAsset(src:string){
 return 'mobile/'+src.replace(/\.webp$/,'.jpg')
}

export function Photo({src,...props}:ImgHTMLAttributes<HTMLImageElement>&{src:string}){
 const small=mobileAsset(src)
 const [failed,setFailed]=useState('')
 const mobile=matchMedia('(max-width: 800px), (pointer: coarse)').matches
 const first=mobile?small:src
 const backup=mobile?src:small
 return <img {...props} src={failed===first?backup:first}
  onError={failed===first?undefined:()=>setFailed(first)}/>
}
