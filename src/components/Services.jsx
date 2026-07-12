function Services() {

const services=[

{
icon:"🚚",
title:"Free Delivery"
},

{
icon:"💳",
title:"Secure Payment"
},

{
icon:"↩️",
title:"Easy Returns"
},

{
icon:"🎧",
title:"24x7 Support"
}

];

return(

<div className="container my-5">

<div className="row">

{services.map((item,index)=>(

<div
className="col-md-3 mb-3"
key={index}
>

<div className="card text-center p-4 service-card">

<h1>{item.icon}</h1>

<h5>{item.title}</h5>

</div>

</div>

))}

</div>

</div>

)

}

export default Services;