import { CiSearch } from "react-icons/ci";
import { IoIosContacts } from "react-icons/io";
import images1 from '../../assets/s1.png'
function Header (){
    return(
        <>
        <div className='flex justify-end items-center gap-15 p-5 pr-8 h-2cm w-full bg-gray-800  list-none text-white'>
      <li>Home</li>
      <li>Servics</li>
      <li>Contact us</li>
      <li>Product</li>
    </div>
    <div className="flex justify-between m-6 items-center">
        <div className="text-black text-2xl">
            <CiSearch />
        </div>

        <img className="w-40 h-30 rounded-t-lg" src={images1}  />
        <div className="text-black text-2xl">
            <IoIosContacts />
        </div>
       
    </div>
        </>
    )
}
export default Header