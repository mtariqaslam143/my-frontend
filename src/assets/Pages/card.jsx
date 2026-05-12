
import { Link } from "react-router-dom";

function card(props){
    return(
        <>

        <div className='flex-wrap   border rounded-2xl w-fit p-2 m-5 flex flex-col gap-y-2  '>
            <img className='w-60 h-70  rounded-2xl' src={props.img} alt="" />
            <p className="flex justify-center">{props.p} </p>
            <div className="list-none flex justify-center  gap-4">
                <li className='line-through text-gray-500 text-sm'>Rs.{props.oldprice}.00</li>
            <li >Rs.{props.newprice}.00</li>
            </div>
            <div className="flex justify-center align-middle ">
             <Link to='/addtocart'
             state={{img: props.img,name: props.p,price: props.newprice}}>
                <button className='border w-fit p-2 rounded-4xl bg-blue-500 text-white '>Add to card</button></Link> 
            </div>
            
        </div>

        </>
    )
}
export default card