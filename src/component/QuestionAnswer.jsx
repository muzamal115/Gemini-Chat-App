
import React from 'react'
import Answer from './Answer';

const QuestionAnswer = ({item,index}) => {
  return (
    <>
   
                 <div key={index} className={item.type=='q'?'flex justify-end   ':''}>
                  {
                   item.type=='q'?<li className='list-none p-2 dark:bg-zinc-700 bg-red-100  rounded-tl-3xl rounded-br-3xl rounded-bl-3xl' key={index}><Answer totalResult={1} ans={item.text} index={index} type={item.type}  /></li>:
                  item.text.map((ansItem,ansIndex)=>(
                    <li className='list-none pt-5' key={ansIndex}><Answer totalResult={item.length} ans={ansItem} index={ansIndex} type={item.type}  /></li>
                  ))
                  }
                </div>
    </>
  )
}

export default QuestionAnswer