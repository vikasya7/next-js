import React from 'react'

const Page = async({params}) => {
    const res=await params
    const pageNo=res.id
  return (

    <div>Page : {pageNo}</div>
  )
}

export default Page