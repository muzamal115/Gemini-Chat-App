import React, { useEffect, useRef, useState } from 'react'
import { URL } from './constants'

import RecentHistory from './component/RecentHistory';
import QuestionAnswer from './component/QuestionAnswer';
const App = () => {
  const[question,setQuestion]=useState("")
  const[result,setResult]=useState([]);
   const[resentHistory,setResentHistory]=useState(JSON.parse(localStorage.getItem('history')));
   const[selectedHistory,setSelectedHistory]=useState('');
   const[loader,setLoader]=useState(false)
   const[showSearchList,setShowSearchList]=useState(true)
    const[showMobileSearchList,setShowMobilieSearchList]=useState(false)
   const scrollToAns=useRef()

  const askQuestion=async()=>{

   if(!question && !selectedHistory){
    return false
   }
   if(question){
      if(localStorage.getItem('history'))
    {
     let history=JSON.parse(localStorage.getItem('history'))
     history=history.slice(0,15)
     history=[question,...history]
     history=history.map((item,index)=>(
      item.charAt(0).toUpperCase()+item.slice(1).trim()
     ))
     history=[...new Set(history)]
     localStorage.setItem('history',JSON.stringify(history))
     setResentHistory(history)
    }
    else{
      localStorage.setItem('history',JSON.stringify([question]))
      setResentHistory([question])
    }
   }

   const payloadData=question||selectedHistory

   const  payload={
 "contents": [
      {
        "parts": [
          {
            "text":   payloadData
          }
        ]
      }
    ]
  }

setLoader(true)
    let response = await fetch(URL,{
    method:'POST',
     headers: { "Content-Type": "application/json" },
    body:JSON.stringify(payload)
    })

  response = await response.json();
  let dataString=response.candidates[0].content.parts[0].text
 
  
  dataString=dataString.split("* ")
  //  console.log(dataString);
  dataString=dataString.map((item)=>item.trim())
  // console.log(dataString); 
  setResult([...result,{type:'q',text:question?question:selectedHistory},{type:'a',text:dataString}]);
  setQuestion('')
  setTimeout(()=>{
  scrollToAns.current.scrollTop=scrollToAns.current.scrollHeight;
  },[500])
  setLoader(false)

  }
 
   

    const clearHistory=()=>{
      localStorage.clear();
      setResentHistory([]);
    }
    
    const isEnter=(e)=>{
   if(e.key=="Enter"){
        askQuestion();
   }
   
    }

    useEffect(()=>{
    
     
     askQuestion();
     
    
     
    },[selectedHistory])
    const[darkMode,setDarkMode]=useState('dark')
    useEffect(()=>{
     
      if(darkMode=='dark'){
        document.documentElement.classList.add('dark')
      }
      else{
          document.documentElement.classList.remove('dark')
      }
    },[darkMode])
  
  return (
    
    <div className={darkMode=='dark'?'dark':'light'}>
      
    <div className=' w-full h-screen flex'>
        <div onClick={(()=>setShowMobilieSearchList(false))} className={ showMobileSearchList?' w-full h-full  fixed  md:hidden bg-black/80 dark:bg-black/70 z-10    ' : ' w-0 h-0'}> 

      </div>
     
       <button  onClick={()=>setShowMobilieSearchList(true)} className='absolute  top-2 left-2 md:hidden   cursor-pointer '> <svg 
       className='hover:text-zinc-400 dark:text-white text-zinc-800' dxmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="currentColor"><path d="M120-240v-66.67h720V-240H120Zm0-206.67v-66.66h720v66.66H120Zm0-206.66V-720h720v66.67H120Z"/></svg></button>
     

    <RecentHistory clearHistory={clearHistory} resentHistory={resentHistory} setSelectedHistory={setSelectedHistory} setResentHistory={setResentHistory}  setDarkMode={setDarkMode}
       showSearchList={showSearchList} setShowSearchList={setShowSearchList}  showMobileSearchList={showMobileSearchList} setShowMobilieSearchList={setShowMobilieSearchList}/>
      <div className='flex-1 py-7 w-full sm:w-auto  px-10  lg:px-12  xl:px-48   '>
        <h1 className=' pb-1 text-center bg-clip-text text-transparent text-4xl bg-gradient-to-r from-pink-700 to-violet-700'>
          Hello User, Ask me Anything
        </h1>
        {
              loader?
              <div role="status" className='text-center '>
    <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-purple-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
    </svg>
    <span className="sr-only">Loading...</span>
</div>:null
            }
        <div ref={scrollToAns} className='h-auto md:max-h-10/12 max-h-[80%] overflow-auto py-4 pb-10 overflow-x-hidden '>

          <div className="dark:text-zinc-200 text-zinc-800  ">

        

            <ul>
                  
              {

                result.map(
                  (item,index)=>(
               <QuestionAnswer key={index} item={item} index={index}/>
                )
                 
                )
              }
            </ul>



          </div>

        </div>
        <div 
        className='flex  dark:bg-zinc-800 bg-red-100   w-full xl:w-2/3 border border-zinc-700 px-5 h-20  dark:text-white text-zinc-800 mx-auto rounded-full'>
          <input type="text" placeholder='Ask me anything ' 
          onKeyDown={isEnter}
          value={question} onChange={(e)=>setQuestion(e.target.value)}
          className=' bg-transparent outline-none pr-2 text-lg  h-full flex-1' />
          <button className='cursor-pointer ' onClick={askQuestion}>Ask</button>
        </div>
      </div>
     
    </div>
    </div>
    
  )
}

export default App;