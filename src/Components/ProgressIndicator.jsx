export default function ProgressIndicator({

page,
total

}){

return(

<div className="flex gap-2">

{

Array.from({length:total}).map((_,i)=>(

<div

key={i}

className={`h-2 rounded-full transition-all duration-500

${

page===i

?

"w-8 bg-rose-500"

:

"w-2 bg-pink-200"

}

`}

/>

))

}

</div>

)

}