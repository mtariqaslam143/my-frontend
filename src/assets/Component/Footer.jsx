import { FaInstagramSquare,FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";


function Footer() {
  return (
    <>
    <hr />
    <footer className="bg-gray-900 text-white p-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        
        <div>
          <h2 className="text-xl font-bold mb-3">DogarShope</h2>
          <p className="text-sm text-gray-400">
            We provide quality products at the best price. Your trust is our priority.
          </p>
        </div>

        
        <div>
          <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-400 ">
            <li>Home</li>
            <li>Services</li>
            <li>Products</li>
            <li>Contact</li>
          </ul>
        </div>

        
        <div>
          <h2 className="text-lg font-semibold mb-3">Contact</h2>
          <p className="text-gray-400">Email: usmanali1947@gamil.cm</p>
          <p className="text-gray-400">Phone: 0308-5968935</p>
        </div>

       
        <div>
          <h2 className="text-lg font-semibold mb-3">Follow Us</h2>
          <div className="flex gap-4 text-gray-400">
            <span> <FaFacebook /> Facebook</span>
            <span> <FaInstagramSquare />Instagram</span>
            <span><FaLinkedin />Linkedin</span>
          </div>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="text-center text-gray-500 mt-8 border-t border-gray-700 pt-5">
        © 2026 MyShop. All rights reserved.
      </div>
    </footer>
    </>
    
  );
}

export default Footer;