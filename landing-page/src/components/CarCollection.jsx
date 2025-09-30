import { FaChevronDown } from "react-icons/fa"

const CarCollection = () => {
  return (
    <div id="CarCollection" className='bg-[#dddddd] min-h-screen shadow py-5 '>

      <section className='px-8 py-5'>
        <div className='flex justify-between pb-5'>
          <h3 className='font-semibold text-2xl flex items-center'>
          Our Car Collections
          <FaChevronDown className="md:hidden text-[17px] text-gray-600 ml-5 mt-2"/>
          </h3>


          <a href="#" className='hidden md:flex text-2xl  text-black font-medium md:text-[15px] md:text-[#317764]  items-center'>See All Collection 
          <span className='hidden md:block items-center ml-2 '>&gt;</span> 
          </a>
        </div>

      <div className="grid
                   grid-cols-1
                   sm:grid-cols-2
                   md:grid-cols-3
                   gap-10 
                   items-center">

      <div>
        <img src="col1.png"
         alt="collection" 
         className='object-cover w-full h-100 rounded-[12px] mb-3'
         />
         <p className="text-gray-700 text-lg">Toyota Hilux 2022 200mk/h <span className='text-[20px] font-medium'>$850/d</span></p>
      </div>

      
      <div>
        <img src="col2.png"
         alt="collection"
         className='object-cover w-full h-100 rounded-[12px] mb-3'
         />
         <p className="text-gray-700 text-lg">Toyota Camry 2022 200mk/h <span className='text-[20px] font-medium'>$850/d</span></p>
		
      </div>

      
      <div>
        <img src="col3.png"
         alt="collection"
         className='object-cover w-full h-100 rounded-[12px] mb-3'
         />
         <p className="text-gray-700 text-lg">Mercedes Benz Gle 64 240mk/h <span className='text-[20px] font-medium'>$850/d</span></p>
      </div>

      </div>
      </section>
      
    </div>
  )
}

export default CarCollection
