
import React, { useEffect, useState } from 'react'
import { checkHeading, replaceHeadingStart } from '../helper'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import ReactMarkdown from 'react-markdown'
const Answer = ({ans,index, totalResult,type}) => {
  // console.log(index);
  
  const[heading,setHeading]=useState(false)
  const[answer,setAnswer]=useState(ans)
  useEffect(()=>{
  
  if(checkHeading(ans)){
    setHeading(true)
    setAnswer(replaceHeadingStart(ans))
  }
  },[])

  const renderer={
    code ({node,inline,className,children,...props}){

      const match=/language-(\w+)/.exec(className || '')
      return !inline &&match?(
        <SyntaxHighlighter
          {...props}
        children={String(children).replace(/\n$/,'')}
        language={match[1]}
        style={dark}
        PreTag="div"
        />
        
      ):(
        <code {...props} className={className}>
         {children}
        </code>
      )

    }
  }
  


return (
  
  <>
    {index == 0 && totalResult>1 
      ? <div className='text-lg font-semibold'>{answer}</div> 
      : <div className={`${heading ? "text-lg pt-2 font-semibold" : type=='q'?'pl-1': 'pl-5'}`}>
    <ReactMarkdown components={renderer}>
  {answer}
</ReactMarkdown>
        </div>
    }
  </>
    
  
   
)
}

export default Answer
  // <div className={`${heading?"text-lg pt-2 ":"pl-5"}`}>{answer}</div>