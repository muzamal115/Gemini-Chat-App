import React from 'react'

const RecentHistory = ({ clearHistory, resentHistory, setSelectedHistory, setResentHistory ,setDarkMode,showSearchList,setShowSearchList,
  showMobileSearchList,setShowMobilieSearchList
}) => {
  const SelectDeleteHistory=(SelectedItem)=>{
    let history=JSON.parse(localStorage.getItem('history'))
   
 history=history.filter((item)=>item!=SelectedItem)
 setResentHistory(history)

 localStorage.setItem('history',JSON.stringify(history))
    
  

  }
  return (
    <>
       {/* For large Screen */}
      <div className=' w-auto dark:bg-zinc-700 bg-red-100 overflow-auto hidden lg:block '>

          <button  onClick={()=>setShowSearchList(!showSearchList)} className={` ${showSearchList? 'w-full flex justify-end   ': '' }cursor-pointer  pt-2  px-5 `}> <svg  className=' hover:text-zinc-400 dark:text-white text-zinc-800' xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="currentColor"><path d="M120-240v-66.67h720V-240H120Zm0-206.67v-66.66h720v66.66H120Zm0-206.66V-720h720v66.67H120Z"/></svg></button>
       
        
        <div className={showSearchList?' flex items-center gap-1 justify-center  mt-5':'hidden'}>
          <h1 className='text-2xl font-medium dark:text-white text-zinc-800 p-0'>
            Recent Search
          </h1>
          <button className='cursor-pointer' onClick={clearHistory}>
            <svg
              className="w-6 hover:text-zinc-400 dark:text-white text-zinc-800 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              fill="#FFFFFF"
            >
              <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
            </svg>
          </button>
        </div>

        <ul className={showSearchList?' pt-5 ':'hidden'}>
          {resentHistory && resentHistory.map((item, index) => (
            <div className='flex justify-between pr-4 py-2 ' key={index}>
              <li
                 onClick={()=>setSelectedHistory(item)}
                className='flex-1 truncate w-60 dark:text-zinc-300 tex-zinc-600 cursor-pointer dark:hover:bg-zinc-600 hover:bg-red-200 pl-5 mr-2'
              >
                {item}
              </li>
              <button className='cursor-pointer' onClick={()=>SelectDeleteHistory(item)}>
                <svg
                  className="w-6 hover:text-zinc-400 dark:text-white text-zinc-800 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  fill="#FFFFFF"
                >
                  <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                </svg>
              </button>
            </div>
          ))}
        </ul>
         <select className=' absolute bottom-2 left-0 h-auto  py-3 px-2 dark:text-white outline-none dark:bg-zinc-700  bg-red-100'
               onChange={(e)=>setDarkMode(e.target.value)} >
                <option className='' value="dark">Dark</option>
                <option value="light">Light</option>
              </select>
      </div>

      {/* For Mobile Screen */}


       <div   className={`transform transition-transform duration-300 ease-in-out w-3/4 h-screen fixed left-0 top-0 z-50 overflow-auto md:hidden 
  ${showMobileSearchList ? 'translate-x-0 dark:bg-zinc-700 bg-red-100' : '-translate-x-full'}`}>

       
       
        
        <div className={showSearchList?' flex items-center gap-1 justify-center  mt-5':'hidden'}>
          <h1 className='text-2xl font-medium dark:text-white text-zinc-800 p-0'>
            Recent Search
          </h1>
          <button className='cursor-pointer' onClick={clearHistory}>
            <svg
              className="w-6 hover:text-zinc-400 dark:text-white text-zinc-800 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              fill="#FFFFFF"
            >
              <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
            </svg>
          </button>
        </div>

        <ul className={showSearchList?' pt-5 ':'hidden'}>
          {resentHistory && resentHistory.map((item, index) => (
            <div className='flex justify-between pr-4 py-2 ' key={index}>
              <li
                 onClick={()=>{setSelectedHistory(item);setShowMobilieSearchList(false)}}
                className='flex-1 truncate w-60 dark:text-zinc-300 tex-zinc-600 cursor-pointer dark:hover:bg-zinc-600 hover:bg-red-200 pl-5 mr-2'
              >
                {item}
              </li>
              <button className='cursor-pointer' onClick={()=>SelectDeleteHistory(item)}>
                <svg
                  className="w-6 hover:text-zinc-400 dark:text-white text-zinc-800 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  fill="#FFFFFF"
                >
                  <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                </svg>
              </button>
            </div>
          ))}
        </ul>
         <select className=' absolute bottom-2 left-0 h-auto  py-3 px-2 dark:text-white outline-none dark:bg-zinc-700  bg-red-100'
               onChange={(e)=>setDarkMode(e.target.value)} >
                <option className='' value="dark">Dark</option>
                <option value="light">Light</option>
              </select>
      </div>


    </>
  )
}

export default RecentHistory
